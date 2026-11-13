function Brand({ href, label }) {
  return (
    <a
      href={href}
      className="group inline-flex shrink-0 items-center gap-[11px] text-inherit no-underline max-[700px]:gap-[9px]"
      aria-label={label}
    >
      <span className="grid size-[46px] shrink-0 place-items-center rounded-[3px] border border-[#454545] bg-[#202020] transition-colors duration-150 group-hover:border-[#777] max-[700px]:size-[40px]">
        <img
          className="block h-[40px] w-[28px] object-contain max-[700px]:h-[35px] max-[700px]:w-[24px]"
          src="/failure-logo.png"
          alt=""
          aria-hidden="true"
          draggable="false"
        />
      </span>
      <span className="flex flex-col items-start gap-[5px] leading-none">
        <span className="text-[18px] font-bold tracking-[-0.035em] text-[#f1f1f1] max-[700px]:text-base">شکست</span>
        <span dir="ltr" className="font-sans text-[9px] font-medium tracking-[0.16em] text-[#929292] transition-colors duration-150 group-hover:text-[#c7c7c7]">failure.ir</span>
      </span>
    </a>
  )
}

export default Brand
