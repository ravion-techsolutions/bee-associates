export default function Preloader() {
  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#FFFCF2]"
      role="status"
      aria-label="Loading"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative flex items-center justify-center">
          <div className="absolute h-32 w-32 rounded-full border-[3px] border-[#F5B301]/20 border-t-[#F5B301] preloader-spin" />
          <div className="absolute h-24 w-24 rounded-full bg-[#FFF6D6]" />
          <img
            src={`${import.meta.env.BASE_URL}logo-symbol.png`}
            alt="Bee Associates"
            className="h-16 w-auto block relative"
            width="96"
            height="126"
            decoding="async"
          />
        </div>

      </div>
      <style>{`
        .preloader-spin { animation: preSpin 1s linear infinite; }
        @keyframes preSpin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
