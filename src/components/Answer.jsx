// import { useEffect, useState } from "react";
// import { checkheading, replaceheadingstarts } from "./helper";

// const Answer = ({ ans,totalresult,index }) => {
//   const [heading, setHeading] = useState(false);
//   const [answer, setAnswer] = useState(ans);

//   useEffect(() => {
//     if (checkheading(ans)) {
//       setHeading(true);
//       setAnswer(replaceheadingstarts(ans));
//     }
//   }, []);

//   return (
//     <>
//     {
//       index==0&&totalresult>1? <span className="pt-2 text-xl block text-white">{answer}</span>:
//        heading ? <span className="pt-2 text-lg block text-white">{answer}</span>:
//        <span className="pl-5">{answer}</span>
       
//     }
      
//     </>
//   )
// }

// export default Answer;
// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";
// import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/default-highlight";
// import { dark } from "react-syntax-highlighter/dist/esm/styles/prism";

// const Answer = ({ ans, type }) => {
//   const components = {
//     code({ inline, className, children, ...props }) {
//       const match = /language-(\w+)/.exec(className || "");

//       if (!inline && match) {
//         return (
//           <SyntaxHighlighter
//             {...props}
//             language={match[1]}
//             style={dark}
//             PreTag="div"
//           >
//             {String(children).replace(/\n$/, "")}
//           </SyntaxHighlighter>
//         );
//       }

//       return (
//         <code
//           {...props}
//           className="rounded bg-zinc-200 px-1 py-0.5 dark:bg-zinc-700"
//         >
//           {children}
//         </code>
//       );
//     },
//   };

//   return (
//     <div
//       className={[
//         "prose max-w-none text-zinc-800 dark:prose-invert dark:text-white",
//         type === "q" ? "pl-1" : "pl-5",
//       ].join(" ")}
//     >
//       <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
//         {String(ans ?? "")}
//       </ReactMarkdown>
//     </div>
//   );
// };

// export default Answer;
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/default-highlight";
import { dark } from "react-syntax-highlighter/dist/esm/styles/prism";

const MarkdownComponents = {
  p({ children }) {
    return <p className="my-1">{children}</p>;
  },

  ul({ children }) {
    return <ul className="my-1 list-disc pl-5">{children}</ul>;
  },

  ol({ children }) {
    return <ol className="my-1 list-decimal pl-5">{children}</ol>;
  },

  li({ children }) {
    return <li className="my-0">{children}</li>;
  },

  h1({ children }) {
    return <h1 className="text-2xl font-bold my-2">{children}</h1>;
  },

  h2({ children }) {
    return <h2 className="text-xl font-bold my-2">{children}</h2>;
  },

  h3({ children }) {
    return <h3 className="text-lg font-semibold my-1">{children}</h3>;
  },

  code({ inline, className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || "");

    if (!inline && match) {
      return (
        <SyntaxHighlighter
          {...props}
          language={match[1]}
          style={dark}
          PreTag="div"
        >
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
      );
    }

    return (
      <code
        {...props}
        className="rounded bg-zinc-200 px-1 py-0.5 dark:bg-zinc-700"
      >
        {children}
      </code>
    );
  },
};

const Answer = ({ ans, type }) => {
  return (
    <div
      className={`max-w-none text-zinc-800 dark:text-white ${
        type === "q" ? "pl-1" : "pl-5"
      }`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={MarkdownComponents}
      >
        {String(ans ?? "")}
      </ReactMarkdown>
    </div>
  );
};

export default Answer;