// import Answer from "./Answer"
// const Question=({item,index})=>{
//     return(
//         <>
//  <li
//       key={index}
//       className={item.type === "q" ? "flex justify-end" : ""}
//     >
//       {item.type === "q" ? (
//         <div className="p-1 border-8 dark:bg-zinc-700 dark:border-zinc-700 bg-red-100 border-red-100 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl w-fit max-w-[80%] break-words">
//           <Answer
//             ans={item.text}
//             totalresult={1}
//             index={index}
//             type={item.type}
//           />
//         </div>
//       ) : (
//         item.text.map((ansitem, ansindex) => (
//           <div key={ansindex} className="text-left p-1 break-words whitespace-pre-wrap">
//   <Answer
//     ans={ansitem}
//     totalresult={item.text.length}
//     type={item.type}
//     index={ansindex}
//   />
// </div>
//         ))
//       )}
//     </li>
//         </>
//     )
// }

// export default Question
import Answer from "./Answer";

const Question = ({ item, index }) => {
  return (
    <li className={item.type === "q" ? "flex justify-end" : ""}>
      {item.type === "q" ? (
        <div className="p-1 border-8 dark:bg-zinc-700 dark:border-zinc-700 bg-gray-200 border-gray-200 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl w-fit max-w-[80%] break-words">
          <Answer
            ans={item.text}
            totalresult={1}
            index={0}
            type={item.type}
          />
        </div>
      ) : (
        <div className="text-left p-1 break-words whitespace-pre-wrap">
          <Answer
            ans={item.text}
            totalresult={1}
            index={0}
            type={item.type}
          />
        </div>
      )}
    </li>
  );
};

export default Question;