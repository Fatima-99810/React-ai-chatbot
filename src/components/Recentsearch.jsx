function Recentsearch({ recenthistory, setrecenthistory, setselecthistory }) {
  const clearhistory = () => {
    localStorage.removeItem("history");
    setrecenthistory([])

  }
  const clearselectedhistory = (selecteditem) => {
    let history = JSON.parse(localStorage.getItem('history'))
    history = history.filter((item) => {
      if (item != selecteditem) {
        return item
      }
    })
    setrecenthistory(history)
    localStorage.setItem('history', JSON.stringify(history))
  }
  return (
    <>
      <div className="col-span-1 bg-white dark:bg-zinc-800 border-r border-slate-200 dark:border-zinc-700 pt-5">        <h1 className="flex items-center justify-between px-5 text-lg font-semibold text-slate-800 dark:text-white"><span>Recent History</span>
        <button onClick={clearhistory} className="cursor-pointer rounded-md p-1 hover:bg-slate-100 dark:hover:bg-zinc-700 transition">
        <svg
  xmlns="http://www.w3.org/2000/svg"
  height="20px"
  width="20px"
  viewBox="0 -960 960 960"
  fill="currentColor"
  className="text-black dark:text-white"
>
            <path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" />
          </svg>
        </button>        </h1>
       <ul className="text-left overflow-y-auto mt-4 px-2">
          {
            recenthistory && recenthistory.map((item, index) => (
              <div className="flex justify-between pr-3 py-1"><li
                key={index}
                onClick={() => setselecthistory(item)}
                className="
    w-full
    px-5 pl-5 truncate
    dark:text-zinc-400 text-zinc-700
    cursor-pointer
    hover:bg-gray-200
    hover:text-black
    dark:hover:bg-zinc-700
    dark:hover:text-zinc-200
  "
              >
                {item}
              </li>
                <button onClick={() => clearselectedhistory(item)} className="
cursor-pointer
p-1
rounded-md
text-slate-400
hover:bg-slate-100
hover:text-red-500
dark:text-zinc-400
dark:hover:bg-zinc-700
dark:hover:text-red-400
transition
">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="20px"
                    width="20px"
                    viewBox="0 -960 960 960"
                    fill="currentColor"
                    className="text-current"
                  >
                    <path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" />
                  </svg>
                </button>
              </div>
            ))
          }
        </ul>
      </div>
    </>
  )
}
export default Recentsearch