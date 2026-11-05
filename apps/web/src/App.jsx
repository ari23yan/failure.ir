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
  if (name === 'reset') {
    return <svg {...common}><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" /><path d="M3 3v5h5" /></svg>
  }
  if (name === 'close') {
    return <svg {...common}><path d="m18 6-12 12M6 6l12 12" /></svg>
  }
  if (name === 'arrow') {
    return <svg {...common}><path d="M7 17 17 7M7 7h10v10" /></svg>
  }
  return null
}

function Note({ failure, index, onOpen }) {
  const number = toPersianDigits(String(index + 1).padStart(2, '0'))

  return (
    <button
      type="button"
      className={`map-node map-node-${index % 5} absolute flex items-center text-right transition duration-200 hover:z-10 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4`}
      style={{
        left: `${failure.position.x + 800}px`,
        top: `${failure.position.y + 550}px`,
        '--note-rotation': failure.rotation,
      }}
      onClick={() => onOpen(failure)}
      aria-label={`باز کردن یادداشت ${number}: ${failure.title}`}
    >
      <span className="map-node-pin" aria-hidden="true">
        <span>{number}</span>
      </span>
      <span className="map-node-card">
        <span className="map-node-code">{failure.code}</span>
        <strong className="map-node-title">{failure.title}</strong>
        <span className="map-node-meta"><span>{failure.category}</span><i /> <span>{failure.date}</span></span>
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
  const searchInputRef = useRef(null)
  const [camera, setCamera] = useState({ x: 0, y: 0, scale: 0.9 })
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('همه')
  const [activeFailure, setActiveFailure] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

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
      const scale = Math.min(2, Math.max(0.35, current.scale * factor))
      const focus = point ?? {
        x: (viewportRef.current?.clientWidth ?? 0) / 2,
        y: (viewportRef.current?.clientHeight ?? 0) / 2,
      }
      const worldX = (focus.x - current.x) / current.scale
      const worldY = (focus.y - current.y) / current.scale
      return { x: focus.x - worldX * scale, y: focus.y - worldY * scale, scale }
    })
  }

  const resetCamera = () => {
    const viewport = viewportRef.current
    if (!viewport) return
    const scale = window.innerWidth < 640 ? 0.8 : 0.9
    setCamera({
      x: viewport.clientWidth / 2 - WORLD_CENTER.x * scale,
      y: viewport.clientHeight / 2 - WORLD_CENTER.y * scale,
      scale,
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

  const focusSearch = () => {
    searchInputRef.current?.focus()
    setMobileMenuOpen(false)
  }

  const handleWheel = (event) => {
    event.preventDefault()
    const bounds = event.currentTarget.getBoundingClientRect()
    const deltaY = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? bounds.height : 1)
    if (!deltaY) return
    zoomAt(Math.exp(-deltaY * 0.0015), { x: event.clientX - bounds.left, y: event.clientY - bounds.top })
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
        x: viewport.clientWidth / 2 - (randomFailure.position.x + 800) * current.scale,
        y: viewport.clientHeight / 2 - (randomFailure.position.y + 550) * current.scale,
      }))
    }
  }

  return (
    <div dir="rtl" className="app-shell flex h-[100svh] min-h-[600px] flex-col overflow-hidden">
      <header className="topbar relative z-20 flex shrink-0 items-center justify-between gap-3">
        <a href="#wall" className="brand-lockup inline-flex shrink-0 items-center" aria-label="صفحهٔ اصلی شکست">
          <img className="brand-logo" src="/failure-logo.png" alt="" aria-hidden="true" draggable="false" />
          <span className="brand-name">شکست</span>
        </a>
        <nav id="site-navigation" className={`site-nav${mobileMenuOpen ? ' is-open' : ''}`} aria-label="منوی اصلی">
          <a className="site-nav-link is-current" href="#wall" aria-current="page" onClick={() => setMobileMenuOpen(false)}>دیوار</a>
          <a className="site-nav-link" href="/submit" onClick={() => setMobileMenuOpen(false)}>ثبت شکست</a>
          <button type="button" className="site-nav-link" onClick={focusSearch}>جست‌وجو</button>
          <a className="site-nav-link" href="/about" onClick={() => setMobileMenuOpen(false)}>درباره</a>
        </nav>
        <button
          type="button"
          className="mobile-menu-trigger"
          aria-expanded={mobileMenuOpen}
          aria-controls="site-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span aria-hidden="true"><i /><i /><i /></span>
          منو
        </button>
        <div className="topbar-actions flex min-w-0 items-center gap-2 sm:gap-4">
          <label className="search-control flex items-center gap-2" aria-label="جست‌وجو در شکست‌ها">
            <Icon name="search" className="size-[17px] shrink-0" />
            <input
              ref={searchInputRef}
              id="search"
              className="search-input min-w-0 flex-1 bg-transparent text-xs outline-none"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="جست‌وجو در نقشه"
            />
          </label>
          <button type="button" onClick={openRandomFailure} className="shuffle-button inline-flex shrink-0 items-center gap-2" aria-label="نمایش یک شکست تصادفی">
            <Icon name="shuffle" className="size-[15px]" />
            <span>شکست تصادفی</span>
          </button>
        </div>
      </header>

      <main id="wall" className="map-main relative flex min-h-0 flex-1 flex-col">
        <section className="wall-intro flex shrink-0 items-end justify-between gap-6">
          <div className="intro-title-group">
            <p className="intro-kicker"><span className="kicker-line" /> اطلسِ شکست / شمارهٔ ۰۱</p>
            <h1 className="wall-title">
              هر شکست، <em>روایتی برای گفتن دارد</em>
            </h1>          </div>
          <div className="intro-aside">
            <div className="archive-count" aria-live="polite" aria-atomic="true">
              <span>{toPersianDigits(String(visibleFailures.length).padStart(2, '0'))}</span>
              <small>/ {toPersianDigits(String(failures.length).padStart(2, '0'))}</small>
            </div>
          </div>
        </section>

        <section className="wall-stage relative min-h-0 flex-1" aria-label="نقشهٔ شکست‌ها">
          <div className="wall-toolbar absolute inset-x-0 top-0 z-10 flex items-center justify-between">
            <div className="wall-caption">
              <span className="wall-status-dot" aria-hidden="true" />
              <span className="map-caption-title">نقشهٔ شکستها</span>
              <span className="caption-divider">/</span>
              <span className="caption-muted">هر نشان، یک یادداشت</span>
            </div>
            <label className="category-control flex items-center gap-2">
              <span>دسته‌ها</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="فیلتر شکستها بر اساس دسته">
                {categories.map((item) => <option key={item} value={item}>{item === 'همه' ? 'همهٔ شکستها' : item}</option>)}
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
            onDragStart={(event) => event.preventDefault()}
            onDoubleClick={(event) => {
              if (event.target.closest('button')) return
              const bounds = event.currentTarget.getBoundingClientRect()
              zoomAt(1.15, { x: event.clientX - bounds.left, y: event.clientY - bounds.top })
            }}
            role="region"
            aria-label="نقشهٔ تعاملی شکست‌ها؛ برای جابه‌جایی بکشید و برای بزرگ‌نمایی از چرخ ماوس استفاده کنید"
          >
            <div
              className="wall-world map-world absolute left-0 top-0 h-[2600px] w-[3600px]"
              style={{ transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.scale})` }}
            >
              <svg className="map-route-network absolute left-0 top-0 pointer-events-none" width="3600" height="2600" viewBox="0 0 3600 2600" aria-hidden="true">
                <path className="route-line" d="M970 1500 C1080 1350 1000 1230 1160 1110 S1350 1080 1535 1200 S1680 1370 1820 1560 S2070 1510 2230 1450" />
                <path className="route-line" d="M1370 730 C1460 760 1570 830 1700 800 S1900 680 2030 720" />
                <path className="route-line" d="M1160 1110 C1280 960 1460 900 1700 800 C1800 890 1840 1030 1930 1150" />
                <path className="route-line" d="M1535 1200 C1510 1360 1460 1490 1420 1600 M1930 1150 C1920 1290 1880 1430 1820 1560" />
              </svg>
              {visibleFailures.map((failure) => <Note key={failure.code} failure={failure} index={failures.indexOf(failure)} onOpen={setActiveFailure} />)}
            </div>
            {visibleFailures.length === 0 && (
              <div className="empty-state pointer-events-none absolute inset-0 px-8 text-center">
                <p>چیزی با این عبارت روی نقشه پیدا نشد.</p>
                <button type="button" className="empty-reset" onClick={() => { setQuery(''); setCategory('همه') }}>
                  پاک‌کردن جست‌وجو و فیلتر
                </button>
              </div>
            )}
          </div>

          <div className="wall-controls pointer-events-none absolute bottom-4 left-3 z-10 flex items-center gap-2">
            <div className="zoom-control pointer-events-auto flex items-center">
              <button type="button" onClick={() => zoomAt(1 / 1.12)} aria-label="کوچک‌نمایی"><Icon name="minus" /></button>
              <span>{toPersianDigits(Math.round(camera.scale * 100))}٪</span>
              <button type="button" onClick={() => zoomAt(1.12)} aria-label="بزرگ‌نمایی"><Icon name="plus" /></button>
            </div>
            <button type="button" className="view-reset pointer-events-auto" onClick={resetCamera} aria-label="بازگشت به نمای اولیه">
              <Icon name="reset" />
            </button>
          </div>
          <p className="wall-help pointer-events-none absolute bottom-5 right-3 z-10 hidden sm:block">کشیدن: جابه‌جایی <span>·</span> اسکرول: زوم <span>·</span> کلیک: یادداشت</p>
        </section>
      </main>

      <FailureDialog failure={activeFailure} onClose={() => setActiveFailure(null)} />
    </div>
  )
}

export default App
