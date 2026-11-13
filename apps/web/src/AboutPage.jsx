import { useEffect } from 'react'
import Brand from './Brand.jsx'

const ABOUT_SECTIONS = [
  {
    number: '۰۱',
    title: 'چرا این وب‌سایت؟',
    text: 'بیشتر جاها از پایان‌های موفق حرف می‌زنیم. این دیوار جایی برای تجربه‌هایی است که به آن پایان نرسیدند: پروژه‌های نیمه‌کاره، تصمیم‌های اشتباه و فرصت‌هایی که از دست رفتند.',
  },
  {
    number: '۰۲',
    title: 'چرا دربارهٔ شکست حرف بزنیم؟',
    text: 'شکست بخشی از زندگی است، حتی وقتی به درس یا شروعی تازه تبدیل نمی‌شود. گفتن آن کمک می‌کند این بخش از تجربهٔ انسانی همیشه پشت روایت موفقیت پنهان نماند.',
  },
  {
    number: '۰۳',
    title: 'چرا بی‌نام؟',
    text: 'گاهی گفتن یک تجربه بدون معرفی خودمان آسان‌تر است. بی‌نام‌نوشتن یک انتخاب عادی است؛ اگر کسی بخواهد، می‌تواند نامش را هم همراه روایت بیاورد.',
  },
  {
    number: '۰۴',
    title: 'چرا دیوار؟',
    text: 'یادداشت‌ها کنار هم می‌مانند، بی‌آنکه رتبه‌بندی شوند یا یکی پاسخ دیگری باشد. می‌شود روی دیوار مکث کرد، خواند و از روایتی به روایت دیگر رفت.',
  },
  {
    number: '۰۵',
    title: 'چرا هر روایت یک کد دارد؟',
    text: 'کد، راهی ساده برای پیدا کردن یا ارجاع دادن به یک یادداشت است. روایت را قابل‌ردیابی می‌کند، بی‌آنکه نام نویسنده شناسهٔ آن باشد.',
  },
]

function AboutPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'دربارهٔ failure.ir'
    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <div dir="rtl" className="min-h-[100svh] bg-[#141414] font-sans text-[#f1f1f1] [font-synthesis:none] [-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [text-rendering:optimizeLegibility]">
      <header className="relative z-20 flex min-h-[76px] items-center justify-between gap-5 border-b border-[#353535] bg-[linear-gradient(180deg,#222_0%,#1a1a1a_100%)] px-[clamp(18px,4.5vw,68px)] text-white max-[700px]:min-h-[68px] max-[700px]:px-[15px]">
        <Brand href="/" label="بازگشت به دیوار شکست" />
        <nav className="flex items-center gap-7 text-xs max-[700px]:gap-4 max-[390px]:gap-3 max-[390px]:text-[10px]" aria-label="منوی اصلی">
          <a className="text-[#a0a0a0] no-underline transition-colors hover:text-white" href="/">دیوار</a>
          <a className="border-b border-[#dedede] py-2 text-white no-underline" href="/about" aria-current="page">درباره</a>
        </nav>
      </header>

      <main id="about" className="mx-auto w-full max-w-[1440px] px-[clamp(20px,7vw,108px)] pb-16 max-[700px]:px-[20px] max-[700px]:pb-10">
        <section className="grid min-h-[520px] grid-cols-[minmax(0,1fr)_minmax(230px,310px)] items-center gap-[clamp(38px,9vw,140px)] py-20 max-[760px]:min-h-0 max-[760px]:grid-cols-1 max-[760px]:gap-10 max-[760px]:py-12" aria-labelledby="about-title">
          <div className="max-w-[760px]">
            <p className="mb-5 flex items-center gap-3 font-sans text-[10px] tracking-[0.04em] text-[#999] max-[700px]:mb-4"><span className="h-[2px] w-7 bg-[#eee]" /> دربارهٔ پروژه / failure.ir</p>
            <h1 id="about-title" className="m-0 font-kara text-[clamp(38px,6vw,76px)] font-light leading-[1.55] tracking-[-0.045em] text-[#f1f1f1] max-[700px]:text-[clamp(35px,10vw,52px)]">
              جایی برای روایت‌هایی که <span className="text-[#888]">به پایان خوش نمی‌رسند</span>
            </h1>
            <p className="mt-7 max-w-[650px] text-[15px] leading-[2.2] text-[#bcbcbc] max-[700px]:mt-5 max-[700px]:text-[13px]">
              failure.ir دیواری از تجربه‌های ناتمام و شکست‌خورده است. اینجا هر روایت می‌تواند همان‌طور که هست بماند؛ لازم نیست به درس، پیروزی یا شروعی تازه ختم شود.
            </p>
            <a href="/#wall" className="mt-8 inline-flex min-h-11 items-center gap-3 border border-[#555] px-4 text-[11px] text-[#eee] no-underline transition-colors hover:border-[#ddd] hover:bg-[#eee] hover:text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              دیدن دیوار <span aria-hidden="true">←</span>
            </a>
          </div>

          <aside className="relative mx-auto w-full max-w-[300px] rotate-[1.5deg] border border-[#c8c8c8] bg-[#e7e7e7] px-7 pb-8 pt-11 text-[#171717] shadow-[0_18px_45px_rgba(0,0,0,0.34)] max-[760px]:max-w-[360px]">
            <span className="absolute left-1/2 top-[11px] h-[13px] w-[13px] -translate-x-1/2 rounded-full border border-[#888] bg-[#f7f7f7] shadow-[0_2px_5px_rgba(0,0,0,0.28)]" aria-hidden="true" />
            <p className="mb-7 font-sans text-[9px] tracking-[0.08em] text-[#777]">یادداشتِ روی دیوار</p>
            <blockquote className="m-0 font-kara text-[25px] font-light leading-[1.9]">
              همه از موفقیت‌هاشون می‌گن. ما از شکست‌هامون می‌نویسیم.
            </blockquote>
            <p className="mb-0 mt-8 border-t border-[#c5c5c5] pt-4 font-sans text-[9px] text-[#777]">failure.ir</p>
          </aside>
        </section>

        <section className="border-t border-[#393939] py-12 max-[700px]:py-9" aria-labelledby="why-title">
          <div className="mb-6 flex items-end justify-between gap-5 max-[700px]:mb-3">
            <div>
              <p className="mb-2 font-sans text-[9px] text-[#888]">چند پرسش ساده</p>
              <h2 id="why-title" className="m-0 font-kara text-[32px] font-light leading-[1.6] max-[700px]:text-[27px]">این دیوار برای چیست؟</h2>
            </div>
            <span className="pb-2 font-sans text-[9px] text-[#777] max-[500px]:hidden">پنج پاسخ کوتاه</span>
          </div>

          <div className="border-b border-[#393939]">
            {ABOUT_SECTIONS.map((item) => (
              <article key={item.number} className="grid grid-cols-[76px_minmax(0,1fr)] gap-5 border-t border-[#393939] py-6 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-8 sm:py-7">
                <span className="pt-1 font-sans text-[11px] text-[#777]">/ {item.number}</span>
                <div className="grid gap-3 md:grid-cols-[minmax(190px,0.75fr)_minmax(0,1.25fr)] md:gap-10">
                  <h3 className="m-0 font-kara text-[21px] font-light leading-[1.7] text-[#eee] max-[700px]:text-[18px]">{item.title}</h3>
                  <p className="m-0 max-w-[660px] text-[12px] leading-[2.1] text-[#aaa] max-[700px]:text-[11px]">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-t border-[#393939] py-12 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-14 max-[700px]:py-9" aria-labelledby="inspiration-title">
          <div>
            <p className="mb-2 font-sans text-[9px] text-[#888]">پشتِ این ایده</p>
            <h2 id="inspiration-title" className="m-0 font-kara text-[30px] font-light leading-[1.7]">الهام از یک پرسش</h2>
          </div>
          <p className="m-0 max-w-[720px] text-[12px] leading-[2.2] text-[#aaa] max-[700px]:text-[11px]">
            این پروژه از نگاه کوستیکا براداتان به شکست و از ایده‌هایی که در کتاب <em className="not-italic text-[#ddd]">In Praise of Failure</em> طرح می‌کند الهام گرفته است: شکست را می‌شود بخشی از وضعیت انسانی دید، نه فقط پله‌ای برای رسیدن به موفقیت. نوشته‌های این دیوار با زبان خودشان روایت می‌شوند.
          </p>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-[#393939] pt-7 text-[10px] text-[#888]">
          <span>failure.ir / دیوار یادداشت‌ها</span>
          <a href="/#wall" className="text-[#ddd] underline decoration-[#666] underline-offset-4 hover:decoration-white">بازگشت به دیوار</a>
        </footer>
      </main>
    </div>
  )
}

export default AboutPage
