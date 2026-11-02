import { useEffect, useRef, useState } from 'react'

const failures = [
  {
    code: 'شکست-۰۰۰۳۸۱',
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
    code: 'شکست-۰۰۰۳۸۲',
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
    code: 'شکست-۰۰۰۳۸۳',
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
    code: 'شکست-۰۰۰۳۸۴',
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
    code: 'شکست-۰۰۰۳۸۵',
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
    code: 'شکست-۰۰۰۳۸۶',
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
    code: 'شکست-۰۰۰۳۸۷',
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
    code: 'شکست-۰۰۰۳۸۸',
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
    code: 'شکست-۰۰۰۳۸۹',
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
    code: 'شکست-۰۰۰۳۹۰',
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
const toPersianDigits = (value) => String(value).replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])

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
      className={`note-card ${failure.tone} group absolute flex min-h-[222px] w-[258px] flex-col text-right transition duration-200 hover:z-10 hover:-translate-y-1 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4`}
      style={{
        left: `${failure.position.x + 800}px`,
        top: `${failure.position.y + 550}px`,
        '--note-rotation': failure.rotation,
      }}
      onClick={() => onOpen(failure)}
      aria-label={`باز کردن شکست ${failure.code}: ${failure.title}`}
    >
      <span className="note-pin" aria-hidden="true" />
      <span className="note-overline">
        <span>{failure.code}</span>
        <span className="note-index-mark" />
      </span>
      <span className="note-title">{failure.title}</span>
      <span className="note-story">{failure.story}</span>
      <span className="note-footer">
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
      className="dialog-backdrop fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <article className={`detail-paper ${failure.tone} relative w-full max-w-xl p-7 pt-12 sm:p-10 sm:pt-14`} role="dialog" aria-modal="true" aria-labelledby="failure-title">
        <span className="note-pin" aria-hidden="true" />
        <button ref={closeRef} type="button" className="detail-close absolute left-4 top-4" onClick={onClose} aria-label="بستن">
          <Icon name="close" />
        </button>
        <p className="detail-code">{failure.code}</p>
        <h2 id="failure-title" className="detail-title">{failure.title}</h2>
        <p className="detail-story">{failure.story}</p>
        <div className="detail-meta">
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
    <div dir="rtl" className="app-shell flex h-[100svh] min-h-[560px] flex-col overflow-hidden">
      <header className="topbar relative z-20 flex shrink-0 items-center justify-between gap-3">
        <a href="#wall" className="brand-lockup inline-flex shrink-0 items-center" aria-label="صفحهٔ اصلی">
          <img src="/failure-logo.png" alt="" className="brand-logo" />
        </a>
        <div className="topbar-context" aria-hidden="true">
          <span>شکست / مجموعه</span>
          <span className="topbar-rule" />
          <span>دفتر ۰۱</span>
        </div>
        <div className="topbar-actions flex min-w-0 items-center gap-2 sm:gap-4">
          <label className="search-control flex items-center gap-2" aria-label="جست‌وجو در شکست‌ها">
            <Icon name="search" className="size-[17px] shrink-0" />
            <input
              className="search-input min-w-0 flex-1 bg-transparent text-xs outline-none"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="کد یا واژه"
            />
          </label>
          <button type="button" onClick={openRandomFailure} className="shuffle-button inline-flex shrink-0 items-center gap-2" aria-label="نمایش یک شکست تصادفی">
            <Icon name="shuffle" className="size-[15px]" />
            <span>تصادفی</span>
          </button>
        </div>
      </header>

      <main id="wall" className="wall-main relative flex min-h-0 flex-1 flex-col">
        <section className="wall-intro flex shrink-0 items-end justify-between gap-6">
          <div className="intro-title-group">
            <p className="intro-kicker"><span className="kicker-line" /> نمایشگاه / ۰۱</p>
            <h1 className="wall-title">یادداشت‌هایی که <em>جایی نرفتند</em></h1>
          </div>
          <div className="intro-aside">
            <p>روایت‌هایی از لحظه‌هایی که<br />در حاشیه‌ی زندگی جا ماندند.</p>
            <div className="archive-count">
              <span>{toPersianDigits(String(visibleFailures.length).padStart(2, '0'))}</span>
              <small>/ {toPersianDigits(String(failures.length).padStart(2, '0'))} یادداشت</small>
            </div>
          </div>
        </section>

        <section className="wall-stage relative min-h-0 flex-1" aria-label="آرشیو یادداشت‌ها">
          <div className="wall-toolbar absolute inset-x-0 top-0 z-10 flex items-center justify-between">
            <div className="wall-caption">
              <span className="wall-status-dot" />
              <span>دیوار / ۰۱</span>
              <span className="caption-divider">/</span>
              <span className="caption-muted">مجموعه‌ی ۰۱</span>
            </div>
            <label className="category-control flex items-center gap-2">
              <span>نمایش</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="فیلتر بر اساس دسته">
                {categories.map((item) => <option key={item} value={item}>{item === 'همه' ? 'همهٔ یادداشت‌ها' : item}</option>)}
              </select>
            </label>
          </div>

          <div
            ref={viewportRef}
            className="wall-viewport absolute inset-x-0 bottom-0 touch-none overflow-hidden"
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
              <p className="empty-state pointer-events-none absolute inset-0 flex items-center justify-center px-8 text-center">یادداشتی با این عبارت پیدا نشد.</p>
            )}
          </div>

          <div className="wall-controls pointer-events-none absolute bottom-4 left-3 z-10 flex items-center gap-2">
            <div className="zoom-control pointer-events-auto flex items-center">
              <button type="button" onClick={() => zoomAt(1 / 1.12)} aria-label="کوچک‌نمایی"><Icon name="minus" /></button>
              <span>{toPersianDigits(Math.round(camera.scale * 100))}٪</span>
              <button type="button" onClick={() => zoomAt(1.12)} aria-label="بزرگ‌نمایی"><Icon name="plus" /></button>
            </div>
          </div>
          <p className="wall-help pointer-events-none absolute bottom-5 right-3 z-10 hidden sm:block">یادداشتی را باز کنید <span>·</span> یا دیوار را بکشید</p>
        </section>
      </main>

      <FailureDialog failure={activeFailure} onClose={() => setActiveFailure(null)} />
    </div>
  )
}

export default App
