export function DesktopEmpty() {
  return (
    <div className="h-[250px] w-full p-8 mx-auto max-w-lg flex flex-col items-center justify-center relative overflow-hidden">
      <div className="border-2 border-main  bg-transparent flex flex-col w-[90%] h-[75%]">
        {/* Titlebar */}
        <div className="h-7 border-b-2 border-main flex items-center px-2 gap-1 shrink-0">
          <div className="w-1.5 h-1.5 bg-main " />
          <div className="w-1.5 h-1.5 bg-main " />
          <div className="w-1.5 h-1.5 bg-main " />
          <span className="text-main/80 text-[9px]  ml-1">null.tsx</span>
        </div>

        {/* Screen — empty */}
        <div className="flex-1 bg-main flex flex-col items-center justify-center gap-2">
          {/* Icon: dashed box */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="opacity-30 text-primary-50"
          >
            <rect
              x="2"
              y="2"
              width="16"
              height="16"
              rx="2"
              stroke="white"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <line
              x1="10"
              y1="7"
              x2="10"
              y2="13"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="7"
              y1="10"
              x2="13"
              y2="10"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <span className="text-primary-50 text-base  tracking-widest">
            nothing here yet
          </span>
        </div>
      </div>
    </div>
  );
}
