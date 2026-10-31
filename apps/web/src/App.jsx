import { useEffect, useRef, useState } from 'react'
import logo from './assets/logo.png'

const failures = [
  {
    code: 'FAIL-000381',
    title: 'ایمیل را نفرستادم',
    story: 'نوشتمش، چند بار خواندمش و هر بار یک جمله را عوض کردم. سه سال بعد پاکش کردم؛ بی‌آن‌که فرستاده باشمش.',
    author: 'ناشناس',
    category: 'تصمیم‌ها',
    date: '۱۴۰۲',
    position: { x: 570, y: 180 },
    tone: 'paper-cream',
    rotation: '-1.4deg',
  },
  {
    code: 'FAIL-000382',
    title: 'شرکت یازده ماه دوام آورد',
    story: 'چهار ماه اسم انتخاب کردیم، سه ماه لوگو ساختیم و چهار ماه محصول را توسعه دادیم. کسی به آن احتیاجی نداشت.',
    author: 'م.',
    category: 'کار',
    date: '۱۴۰۱',
    position: { x: 900, y: 250 },
    tone: 'paper-blue',
    rotation: '1.1deg',
  },
  {
    code: 'FAIL-000383',
    title: 'شش ماه زودتر رفتم',
    story: 'از کاری بیرون آمدم چون فکر می‌کردم بالاخره فهمیده‌ام چه می‌خواهم. نفهمیده بودم.',
    author: 'ناشناس',
    category: 'کار',
    date: '۱۳۹۹',
    position: { x: 1230, y: 170 },
    tone: 'paper-pink',
    rotation: '1.8deg',
  },
  {
    code: 'FAIL-000384',
    title: 'سه بار درخواست دادم',
    story: 'هر بار جواب رد آمد. بار سوم، دیگر حتی منتظر ایمیل نماندم؛ خودم پوشهٔ هرزنامه را هم نگاه نکردم.',
    author: 'ناشناس',
    category: 'تحصیل',
    date: '۱۴۰۰',
    position: { x: 360, y: 560 },
    tone: 'paper-green',
    rotation: '0.8deg',
  },
  {
    code: 'FAIL-000385',
    title: 'قرار بود ازدواج کنیم',
    story: 'از قبل اسم بچه‌ها را انتخاب کرده بودیم. برای همین، وقتی تمام شد، حتی نمی‌دانستم برای کدام آینده عزاداری کنم.',
    author: 'ر.',
    category: 'رابطه',
    date: '۱۳۹۸',
    position: { x: 735, y: 650 },
    tone: 'paper-cream',
    rotation: '-0.7deg',
  },
  {
    code: 'FAIL-000386',
    title: 'کلید را جا گذاشتم',
    story: 'پشت در ماندم و به همسایه گفتم خانهٔ خودم است. بعد یادم آمد هنوز قرارداد را امضا نکرده‌ام.',
    author: 'ناشناس',
    category: 'روزمره',
    date: '۱۴۰۳',
    position: { x: 1130, y: 600 },
    tone: 'paper-yellow',
    rotation: '1.5deg',
  },
  {
    code: 'FAIL-000387',
    title: 'آن روز زنگ نزدم',
    story: 'شماره‌اش هنوز در گوشی‌ام هست. حالا دیگر بهانه‌ای برای تماس ندارم.',
    author: 'ناشناس',
    category: 'خانواده',
    date: '۱۳۹۷',
    position: { x: 170, y: 950 },
    tone: 'paper-blue',
    rotation: '-1.1deg',
  },
  {
    code: 'FAIL-000388',
    title: 'فکر می‌کردم وقت هست',
    story: 'همیشه می‌گفتم هفتهٔ بعد. هفتهٔ بعد، آرام و بی‌سروصدا، تمام شد.',
    author: 'ن.',
    category: 'تصمیم‌ها',
    date: '۱۴۰۲',
    position: { x: 620, y: 1050 },
    tone: 'paper-pink',
    rotation: '0.9deg',
  },
  {
    code: 'FAIL-000389',
    title: 'نقاشی را تمام نکردم',
    story: 'بوم هنوز روی زمین اتاق است. گاهی از رویش رد می‌شوم که یادم بماند یک چیزی نیمه‌کاره مانده.',
    author: 'ناشناس',
    category: 'هنر',
    date: '۱۴۰۱',
    position: { x: 1020, y: 1010 },
    tone: 'paper-green',
    rotation: '-1.7deg',
  },
  {
    code: 'FAIL-000390',
    title: 'یک بلیت اضافه خریدم',
    story: 'برای کسی که قرار بود بیاید. قطار که راه افتاد، صندلی کناری خالی بود و من به پنجره نگاه می‌کردم.',
    author: 'ناشناس',
    category: 'رابطه',
    date: '۱۴۰۰',
    position: { x: 1430, y: 900 },
    tone: 'paper-yellow',
    rotation: '1.2deg',
  },
]

const categories = ['همه', ...new Set(failures.map((failure) => failure.category))]
const WORLD_CENTER = { x: 1800, y: 1300 }

function Icon({ name, className = 'size-4' }) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'search') {
    return <svg {...common}><circle cx="10.8" cy="10.8" r="6.4" /><path d="m16 16 4.2 4.2" /></svg>
  }
  if (name === 'shuffle') {
    return <svg {...common}><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" /></svg>
  }
  if (name === 'minus') {
    return <svg {...common}><path d="M5 12h14" /></svg>
  }
  if (name === 'plus') {
    return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>
  }
  if (name === 'close') {
    return <svg {...common}><path d="m18 6-12 12M6 6l12 12" /></svg>
  }
  if (name === 'arrow') {
    return <svg {...common}><path d="M7 17 17 7M7 7h10v10" /></svg>
  }
  return null
}

function Note({ failure, onOpen }) {
  return (
    <button
      type="button"
      className={`note-card ${failure.tone} group absolute flex min-h-[222px] w-[258px] flex-col text-right transition duration-200 hover:z-10 hover:-translate-y-1 hover:shadow-[0_16px_28px_rgba(54,45,34,0.17)] focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#74634d]`}
      style={{
        left: `${failure.position.x + 800}px`,
        top: `${failure.position.y + 550}px`,
        '--note-rotation': failure.rotation,
      }}
      onClick={() => onOpen(failure)}
      aria-label={`باز کردن شکست ${failure.code}: ${failure.title}`}
    >
      <span className="note-pin" aria-hidden="true" />
      <span className="mb-6 flex items-center justify-between gap-3 text-[10px] tracking-[0.12em] text-[#756e64]" dir="ltr">
        <span>{failure.code}</span>
        <span className="size-1 rounded-full bg-[#9d6258]" />
      </span>
      <span className="mb-3 text-[17px] font-semibold leading-7 text-[#332f29]">{failure.title}</span>
      <span className="line-clamp-3 text-[13px] leading-7 text-[#615b52]">{failure.story}</span>
      <span className="mt-auto flex items-center justify-between gap-3 pt-5 text-[10px] text-[#857d72]">
        <span>{failure.category}</span>
        <span>{failure.author}</span>
      </span>
    </button>
  )
}

function FailureDialog({ failure, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!failure) return undefined
    closeRef.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [failure, onClose])

  if (!failure) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#26231f]/35 px-4 py-6 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <article className={`detail-paper ${failure.tone} relative w-full max-w-xl p-7 pt-12 shadow-[0_28px_80px_rgba(31,27,21,0.24)] sm:p-10 sm:pt-14`} role="dialog" aria-modal="true" aria-labelledby="failure-title">
        <span className="note-pin" aria-hidden="true" />
        <button ref={closeRef} type="button" className="absolute left-4 top-4 rounded-full p-2 text-[#766e63] transition hover:bg-black/5 hover:text-[#332f29] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#74634d]" onClick={onClose} aria-label="بستن">
          <Icon name="close" />
        </button>
        <p className="mb-7 text-[11px] tracking-[0.15em] text-[#756e64]" dir="ltr">{failure.code}</p>
        <h2 id="failure-title" className="mb-5 text-2xl font-semibold leading-relaxed text-[#332f29] sm:text-[28px]">{failure.title}</h2>
        <p className="whitespace-pre-line text-[15px] leading-9 text-[#514b43]">{failure.story}</p>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-[#847b6c]/20 pt-5 text-xs text-[#81786d]">
          <span>{failure.category} <span className="px-1">·</span> {failure.date}</span>
          <span>{failure.author}</span>
        </div>
      </article>
    </div>
  )
}

function App() {
  const viewportRef = useRef(null)
  const dragRef = useRef(null)
  const [camera, setCamera] = useState({ x: 0, y: 0, scale: 0.9 })
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('همه')
  const [activeFailure, setActiveFailure] = useState(null)

  useEffect(() => {
    const updateCamera = () => {
      const viewport = viewportRef.current
      if (!viewport) return
      const scale = window.innerWidth < 640 ? 0.8 : 0.9
      setCamera({
        x: viewport.clientWidth / 2 - WORLD_CENTER.x * scale,
        y: viewport.clientHeight / 2 - WORLD_CENTER.y * scale,
        scale,
      })
    }
    updateCamera()
    window.addEventListener('resize', updateCamera)
    return () => window.removeEventListener('resize', updateCamera)
  }, [])

  const visibleFailures = failures.filter((failure) => {
    const searchText = `${failure.code} ${failure.title} ${failure.story} ${failure.category}`.toLocaleLowerCase('fa')
    const matchesQuery = searchText.includes(query.trim().toLocaleLowerCase('fa'))
    return matchesQuery && (category === 'همه' || failure.category === category)
  })

  const zoomAt = (factor, point) => {
    setCamera((current) => {
      const scale = Math.min(1.25, Math.max(0.58, current.scale * factor))
      const focus = point ?? {
        x: (viewportRef.current?.clientWidth ?? 0) / 2,
        y: (viewportRef.current?.clientHeight ?? 0) / 2,
      }
      const worldX = (focus.x - current.x) / current.scale
      const worldY = (focus.y - current.y) / current.scale
      return { x: focus.x - worldX * scale, y: focus.y - worldY * scale, scale }
    })
  }

  const handlePointerDown = (event) => {
    if (event.button !== 0 || event.target.closest('button, input, select, a')) return
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event) => {
    if (dragRef.current?.pointerId !== event.pointerId) return
    const deltaX = event.clientX - dragRef.current.x
    const deltaY = event.clientY - dragRef.current.y
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY }
    setCamera((current) => ({ ...current, x: current.x + deltaX, y: current.y + deltaY }))
  }

  const stopDragging = (event) => {
    if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null
  }

  const handleWheel = (event) => {
    event.preventDefault()
    if (event.ctrlKey || event.metaKey) {
      const bounds = event.currentTarget.getBoundingClientRect()
      zoomAt(Math.exp(-event.deltaY * 0.002), { x: event.clientX - bounds.left, y: event.clientY - bounds.top })
      return
    }
    setCamera((current) => ({ ...current, x: current.x - event.deltaX, y: current.y - event.deltaY }))
  }

  const openRandomFailure = () => {
    const randomFailure = failures[Math.floor(Math.random() * failures.length)]
    setActiveFailure(randomFailure)
    setQuery('')
    setCategory('همه')
    const viewport = viewportRef.current
    if (viewport) {
      setCamera((current) => ({
        ...current,
        x: viewport.clientWidth / 2 - (randomFailure.position.x + 800 + 129) * current.scale,
        y: viewport.clientHeight / 2 - (randomFailure.position.y + 550 + 110) * current.scale,
      }))
    }
  }

  return (
    <div dir="rtl" className="flex h-[100svh] min-h-[560px] flex-col overflow-hidden bg-[#eeece6] text-[#332f29]">
      <header className="relative z-20 flex min-h-[88px] shrink-0 items-center justify-between gap-3 border-b border-[#d5d0c6] bg-[#f3f1eb] px-4 py-3 sm:px-6 lg:px-9">
        <a href="#wall" dir="ltr" className="inline-flex size-14 shrink-0 items-center justify-center" aria-label="صفحهٔ اصلی failure.ir">
          <img src={logo} alt="" className="size-14 shrink-0 object-cover brightness-0 opacity-80" />
        </a>
        <nav className="hidden text-[13px] text-[#39342d] md:block" aria-label="ناوبری اصلی">
          <span aria-current="page">دیوار</span>
        </nav>
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <label className="flex h-9 w-[min(38vw,200px)] items-center gap-2 border-b border-[#c9c3b8] text-[#777064] focus-within:border-[#675c4d] sm:w-[190px]" aria-label="جست‌وجو در شکست‌ها">
            <Icon name="search" className="size-[17px] shrink-0" />
            <input
              className="min-w-0 flex-1 bg-transparent text-xs text-[#332f29] outline-none placeholder:text-[#9a9388]"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="جست‌وجوی کد یا واژه"
            />
          </label>
          <button type="button" onClick={openRandomFailure} className="inline-flex h-9 shrink-0 items-center gap-2 border border-[#bcb5a8] px-3 text-xs text-[#484239] transition hover:bg-[#e9e6de] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#74634d]" aria-label="نمایش یک شکست تصادفی">
            <Icon name="shuffle" className="size-[15px]" />
            <span className="hidden sm:inline">یک یادداشت</span>
          </button>
        </div>
      </header>

      <main id="wall" className="relative flex min-h-0 flex-1 flex-col">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between px-4 pt-4 sm:px-6 sm:pt-5 lg:px-9">
          <div className="pointer-events-auto">
            <h1 className="text-sm font-medium text-[#484239]">یادداشت‌هایی که جایی نرفتند</h1>
            <p className="mt-1 text-[11px] text-[#8b8479]">{visibleFailures.length} یادداشت از دیوار</p>
          </div>
          <label className="pointer-events-auto flex h-8 items-center gap-2 border-b border-[#c9c3b8] bg-[#eeece6]/85 px-1 text-[11px] text-[#756e64]">
            <span className="hidden sm:inline">دسته</span>
            <select className="max-w-[110px] bg-transparent text-[11px] text-[#514b43] outline-none" value={category} onChange={(event) => setCategory(event.target.value)} aria-label="فیلتر بر اساس دسته">
              {categories.map((item) => <option key={item} value={item}>{item === 'همه' ? 'همهٔ یادداشت‌ها' : item}</option>)}
            </select>
          </label>
        </div>

        <div
          ref={viewportRef}
          className="wall-viewport relative min-h-0 flex-1 touch-none overflow-hidden"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
          onWheel={handleWheel}
          onDoubleClick={(event) => {
            if (event.target.closest('button')) return
            const bounds = event.currentTarget.getBoundingClientRect()
            zoomAt(1.15, { x: event.clientX - bounds.left, y: event.clientY - bounds.top })
          }}
          role="region"
          aria-label="دیوار یادداشت‌ها؛ برای حرکت، روی فضای خالی بکشید"
        >
          <div
            className="wall-world absolute left-0 top-0 h-[2600px] w-[3600px]"
            style={{ transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.scale})` }}
          >
            {visibleFailures.map((failure) => <Note key={failure.code} failure={failure} onOpen={setActiveFailure} />)}
          </div>
          {visibleFailures.length === 0 && (
            <p className="pointer-events-none absolute inset-0 flex items-center justify-center px-8 text-center text-sm text-[#777064]">یادداشتی با این عبارت پیدا نشد.</p>
          )}
        </div>

        <div className="pointer-events-none absolute bottom-4 left-4 z-10 flex items-center gap-2 sm:bottom-6 sm:left-6">
          <div className="pointer-events-auto flex h-9 items-center border border-[#d0cbc0] bg-[#f3f1eb]/90 text-[#5c554b]">
            <button type="button" className="grid size-9 place-items-center transition hover:bg-[#e8e4dc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#74634d]" onClick={() => zoomAt(1 / 1.12)} aria-label="کوچک‌نمایی"><Icon name="minus" /></button>
            <span className="min-w-[42px] text-center text-[10px] tabular-nums" dir="ltr">{Math.round(camera.scale * 100)}%</span>
            <button type="button" className="grid size-9 place-items-center transition hover:bg-[#e8e4dc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#74634d]" onClick={() => zoomAt(1.12)} aria-label="بزرگ‌نمایی"><Icon name="plus" /></button>
          </div>
        </div>
        <p className="pointer-events-none absolute bottom-6 right-5 z-10 hidden text-[10px] text-[#8b8479] sm:block lg:right-9">برای دیدن، یادداشتی را باز کنید <span className="px-1">·</span> برای گشتن، دیوار را بکشید</p>
      </main>

      <FailureDialog failure={activeFailure} onClose={() => setActiveFailure(null)} />
    </div>
  )
}

export default App
