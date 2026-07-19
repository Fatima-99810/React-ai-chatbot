import { useEffect, useRef, useState } from "react";
import { url, API_KEY } from "./console";
import Recentsearch from "./components/Recentsearch";
import Question from "./components/Question"
function Apple() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState([]);
  const [recenthistory, setrecenthistory] = useState(JSON.parse(localStorage.getItem('history')))
  const [selecthistory, setselecthistory] = useState('')
  const scrollToAction = useRef();
  const bottomRef = useRef(null);
  const [Loader, setLoader] = useState(false);
  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({
      behavior: "auto",
      block: "end",
    });
  };
  const askQuestion = async () => {
    if (!question && !selecthistory) {
      return false
    }
    if (question) {
      if (localStorage.getItem("history")) {
        let history = JSON.parse(localStorage.getItem("history"));

        history = [
          question,
          ...history.filter(item => item !== question)
        ];

        localStorage.setItem("history", JSON.stringify(history));
        setrecenthistory(history);

      } else {
        localStorage.setItem("history", JSON.stringify([question]));
        setrecenthistory([question]);
      }
    }

    const payloaddata = question ? question : selecthistory

    if (!payloaddata.trim()) {
      setResult([
        {
          type: "a",
          text: "Please enter a question."
        }
      ]);
      return;
    }
    const payload = {
      model: "llama-3.1-8b-instant",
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
    setLoader(true)
    try {
      let response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error("Request failed");
      }
      setResult(prev => [
        ...prev,
        { type: "q", text: payloaddata },
        { type: "a", text: "" }     // ✅ String
      ]);

      setTimeout(scrollToBottom, 0);
      const reader = response.body?.getReader();

      if (!reader) {
        throw new Error("Streaming is not supported.");
      }
      const decoder = new TextDecoder();
      let fullAnswer = "";
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");

        buffer = lines.pop();

        for (let line of lines) {
          line = line.trim();

          if (!line.startsWith("data: ")) continue;

          const data = line.replace("data: ", "").trim();

          if (data === "[DONE]") break;
          try {
            const json = JSON.parse(data);

            const token = json.choices?.[0]?.delta?.content || "";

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
      scrollToBottom();

      setQuestion("");

    } catch (error) {
      console.log(error);

      setResult(prev => [
        ...prev,
        {
          type: "a",
          text: "Something went wrong!"
        }
      ]);

    } finally {
      setLoader(false);
    }

  };

  console.log(recenthistory);

  const isEnter = (event) => {
    console.log(event.key);
    if (event.key == 'Enter') {
      askQuestion();
    }
  }
  useEffect(() => {
    if (selecthistory) {
      console.log(selecthistory);
      askQuestion();
    }
  }, [selecthistory]);
  const [darkmode, setdarkmode] = useState("dark")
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
    <div className={darkmode == "dark" ? "dark" : "light"}>
      <div className="grid grid-cols-5 h-screen text-center overflow-hidden bg-slate-50 dark:bg-zinc-900">
        <select
          value={darkmode}
          onChange={(e) => setdarkmode(e.target.value)}
          className="fixed bottom-5 left-5
            bg-white
dark:bg-zinc-800
text-slate-700
dark:text-white
border
border-slate-300
dark:border-zinc-700
shadow-md
             border border-zinc-600
             rounded-md px-3 py-2"
        >
          <option value="dark" className="bg-zinc-800 text-white">
            Dark
          </option>
          <option value="light" className="bg-white text-black">
            Light
          </option>
        </select>
        <Recentsearch recenthistory={recenthistory} setrecenthistory={setrecenthistory} setselecthistory={setselecthistory} />

        <div className="col-span-4 p-10 bg-slate-50 dark:bg-zinc-900">          <h1 className="text-4xl bg-clip-text text-transparent bg-gradient-to-r from-pink-700 to-violet-700">Hi, Ask me Something</h1>
          {
            Loader ? <div role="status">
              <svg
                aria-hidden="true"
                className="inline w-8 h-8 text-gray-200 animate-spin fill-purple-600"
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908Z"
                  fill="currentColor"
                />
                <path
                  d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                  fill="currentFill"
                />
              </svg>
              <span className="sr-only">Loading...</span>
            </div> : null
          }
          <div
            ref={scrollToAction}
            className="
    w-full
    h-[450px]
    overflow-y-auto
    overflow-x-hidden
    text-left
    mb-5
    text-slate-700
    dark:text-zinc-100
    px-2
"
          >
            <ul>
              {result.map((item, index) => (
                <Question key={index} item={item} index={index} />
              ))}
            </ul>
            <div ref={bottomRef}></div>
          </div>
          <div className="
w-1/2
mx-auto
flex
items-center
p-2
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
              className="
w-full
bg-transparent
outline-none
px-4
text-slate-700
dark:text-white
placeholder:text-slate-400
"
              placeholder="Ask me anything..."
            />

            <button
  onClick={askQuestion}
  className="
    bg-blue-500
    hover:bg-blue-600
    text-white
    px-6
    py-2
    rounded-full
    shadow-md
    transition-all
    cursor-pointer
  "
>
  Ask
</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Apple;

