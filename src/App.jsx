
import { useEffect, useRef, useState } from "react";
import { url, API_KEY } from "./console";
import Recentsearch from "./components/Recentsearch";
import Question from "./components/Question";

function Apple() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState([]);

  const [recenthistory, setrecenthistory] = useState(
    JSON.parse(localStorage.getItem("history") || "[]")
  );

  const [selecthistory, setselecthistory] = useState("");
  const [Loader, setLoader] = useState(false);
  const [darkmode, setdarkmode] = useState("dark");

  const bottomRef = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  };

  const askQuestion = async () => {
    if (Loader) return;

    if (!question.trim() && !selecthistory) return;

    const payloaddata = question.trim()
      ? question.trim()
      : selecthistory;

    if (!payloaddata.trim()) return;

    const history = [
      payloaddata,
      ...recenthistory.filter((item) => item !== payloaddata),
    ];

    localStorage.setItem("history", JSON.stringify(history));
    setrecenthistory(history);

    const payload = {
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content:
            "Give clean and compact markdown answers. Avoid unnecessary blank lines. Use bullet points for lists.",
        },
        {
          role: "user",
          content: payloaddata,
        },
      ],
      stream: true,
    };

    setResult((prev) => [
      ...prev,
      { type: "q", text: payloaddata },
      { type: "a", text: "" },
    ]);

    setQuestion("");
    setselecthistory("");
    setLoader(true);

    setTimeout(scrollToBottom, 100);

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `API Error ${response.status}: ${errorText}`
        );
      }

      const reader = response.body?.getReader();

      if (!reader) {
        throw new Error("Streaming is not supported.");
      }

      const decoder = new TextDecoder();

      let fullAnswer = "";
      let buffer = "";
      let finished = false;

      while (!finished) {
        const { value, done } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (let line of lines) {
          line = line.trim();

          if (!line.startsWith("data: ")) continue;

          const data = line.slice(6).trim();

          if (data === "[DONE]") {
            finished = true;
            break;
          }

          try {
            const json = JSON.parse(data);

            const token =
              json.choices?.[0]?.delta?.content || "";

            if (!token) continue;

            fullAnswer += token;

            setResult((prev) => {
              const copy = [...prev];

              copy[copy.length - 1] = {
                type: "a",
                text: fullAnswer,
              };

              return copy;
            });

            setTimeout(scrollToBottom, 0);
          } catch (error) {
            console.log("JSON parse error:", error);
          }
        }
      }

      if (!fullAnswer) {
        throw new Error("Empty response received from AI.");
      }

      scrollToBottom();

    } catch (error) {
      console.error("Chatbot error:", error);

      setResult((prev) => {
        const copy = [...prev];

        copy[copy.length - 1] = {
          type: "a",
          text: "Something went wrong! Please try again.",
        };

        return copy;
      });

    } finally {
      setLoader(false);
    }
  };

  const isEnter = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      askQuestion();
    }
  };

  useEffect(() => {
    if (darkmode === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
  }, [darkmode]);

  return (
    <div className={darkmode === "dark" ? "dark" : "light"}>

      <div className="
        grid
        grid-cols-[110px_minmax(0,1fr)]
        sm:grid-cols-[145px_minmax(0,1fr)]
        md:grid-cols-5
        h-screen
        overflow-hidden
        bg-slate-50
        dark:bg-zinc-900
        text-center
      ">

        {/* Dark / Light Mode */}

        <select
          value={darkmode}
          onChange={(e) => setdarkmode(e.target.value)}
          className="
            fixed
            bottom-3 left-3
            md:bottom-5 md:left-5
            z-50
            bg-white dark:bg-zinc-800
            text-slate-700 dark:text-white
            border border-slate-300 dark:border-zinc-700
            shadow-md
            rounded-md
            px-2 md:px-3
            py-2
            text-sm
          "
        >
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>

        {/* Recent History Sidebar */}

        <Recentsearch
          recenthistory={recenthistory}
          setrecenthistory={setrecenthistory}
          setselecthistory={setselecthistory}
        />

        {/* Main Chat Area */}

        <main className="
          col-span-1
          md:col-span-4
          min-w-0
          min-h-0
          h-full
          flex
          flex-col
          p-3
          sm:p-5
          md:p-10
          bg-slate-50
          dark:bg-zinc-900
        ">

          {/* Main Heading */}

          <h1 className="
            shrink-0
            text-xl
            sm:text-2xl
            md:text-4xl
            font-medium
            text-center
            bg-clip-text
            text-transparent
            bg-gradient-to-r
            from-pink-700
            to-violet-700
            mb-4
            md:mb-6
          ">
            Hi, Ask me Something
          </h1>

          {/* Loading Animation */}

          {Loader && (
            <div role="status" className="shrink-0 text-center mb-3">
              <svg
                aria-hidden="true"
                className="
                  inline
                  w-7 h-7
                  text-gray-200
                  animate-spin
                  fill-purple-600
                "
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082Z"
                  fill="currentColor"
                />
                <path
                  d="M93.9676 39.0409C96.3932 38.4037 97.8627 35.9116 97.0079 33.5539C95.2936 28.8227 92.8714 24.3692 89.8167 20.348C85.8455 15.1198 80.8828 10.7234 75.2132 7.41285C69.5436 4.1023 63.2759 1.94025 56.7701 1.05124C51.7667 0.367541 46.6976 0.446843 41.7345 1.27873C39.2614 1.69328 37.8131 4.19778 38.4502 6.62326C39.0873 9.04874 41.5697 10.4717 44.0506 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9929 12.5457 70.6334 15.2552C75.2738 17.9648 79.3349 21.5614 82.585 25.841C84.9177 28.9124 86.8667 31.7767 88.182 35.8758C89.0832 38.2157 91.542 38.2157 93.9676 39.0409Z"
                  fill="currentFill"
                />
              </svg>
              <span className="sr-only">Loading...</span>
            </div>
          )}

          {/* Chat Messages Area */}

          <div
            className="
              flex-1
              min-h-0
              w-full
              overflow-y-auto
              overflow-x-hidden
              text-left
              text-slate-700
              dark:text-zinc-100
              px-1
              sm:px-2
              mb-3
            "
          >
            <ul className="w-full">
              {result.map((item, index) => (
                <Question
                  key={index}
                  item={item}
                  index={index}
                />
              ))}
            </ul>

            <div ref={bottomRef}></div>
          </div>

          {/* Chat Input */}

          <div className="
            shrink-0
            w-full
            max-w-2xl
            mx-auto
            flex
            items-center
            gap-1
            p-1.5
            sm:p-2
            rounded-full
            bg-white
            dark:bg-zinc-800
            border
            border-slate-300
            dark:border-zinc-700
            shadow-md
          ">

            <input
              type="text"
              value={question}
              onKeyDown={isEnter}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={Loader}
              className="
                flex-1
                min-w-0
                bg-transparent
                outline-none
                px-3
                sm:px-4
                py-2
                text-sm
                sm:text-base
                text-slate-700
                dark:text-white
                placeholder:text-slate-400
              "
              placeholder="Ask me anything..."
            />

            <button
              onClick={askQuestion}
              disabled={Loader || !question.trim()}
              className="
                shrink-0
                bg-blue-500
                hover:bg-blue-600
                disabled:opacity-50
                text-white
                px-4
                sm:px-6
                py-2
                rounded-full
                shadow-md
                transition-all
                cursor-pointer
                text-sm
                sm:text-base
              "
            >
              Ask
            </button>

          </div>

        </main>
      </div>
    </div>
  );
}

export default Apple;
