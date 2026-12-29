
function Recentsearch({
  recenthistory,
  setrecenthistory,
  setselecthistory,
}) {
  const clearhistory = () => {
    localStorage.removeItem("history");
    setrecenthistory([]);
  };

  const clearselectedhistory = (selecteditem) => {
    const history = (recenthistory || []).filter(
      (item) => item !== selecteditem
    );

    setrecenthistory(history);
    localStorage.setItem("history", JSON.stringify(history));
  };

  return (
    <div className="
      w-full
      md:col-span-1
      bg-white dark:bg-zinc-800
      border-b md:border-b-0 md:border-r
      border-slate-200 dark:border-zinc-700
      pt-3 md:pt-5
      pb-2
      md:h-screen
      overflow-hidden
    ">
      <h1 className="
        flex items-center justify-between
        px-4 md:px-5
        text-base md:text-lg
        font-semibold
        text-slate-800 dark:text-white
      ">
        <span>Recent History</span>

        <button
          onClick={clearhistory}
          title="Clear all history"
          className="
            cursor-pointer rounded-md p-1
            hover:bg-slate-100
            dark:hover:bg-zinc-700
            transition
          "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="20"
            width="20"
            viewBox="0 -960 960 960"
            fill="currentColor"
            className="text-black dark:text-white"
          >
            <path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" />
          </svg>
        </button>
      </h1>

      <ul className="
          flex flex-col
  gap-2
  overflow-y-auto
  mt-4
  px-1 md:px-2
  max-h-[calc(100vh-100px)]
      ">
        {recenthistory?.map((item, index) => (
          <li
            key={`${item}-${index}`}
            className="
              flex items-center justify-between
              shrink-0 md:shrink
              w-full
              rounded-md
              py-2 md:py-1
              hover:bg-gray-200
              dark:hover:bg-zinc-700
              group
            "
          >
            <button
              onClick={() => setselecthistory(item)}
              className="
                flex-1 min-w-0
                text-left
                px-3
                truncate
                text-sm
                text-zinc-700 dark:text-zinc-300
                cursor-pointer
              "
            >
              {item}
            </button>

            <button
              onClick={() => clearselectedhistory(item)}
              title="Delete history"
              className="
                shrink-0
                cursor-pointer
                p-1 mr-2
                rounded-md
                text-slate-400
                hover:text-red-500
                dark:hover:text-red-400
                transition
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="18"
                width="18"
                viewBox="0 -960 960 960"
                fill="currentColor"
              >
                <path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336Z" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Recentsearch;
