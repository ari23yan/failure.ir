import { useEffect, useMemo, useRef, useState } from 'react'
import { CATEGORY_LABELS_FA } from '@failure-ir/shared'
import { addLike, getApprovedFailures, removeLike } from './api/failures.js'
import AboutPage from './AboutPage.jsx'
import AdminPage from './AdminPage.jsx'
import { SiteFooter, SiteHeader } from './SiteChrome.jsx'
import SubmissionPage from './SubmissionPage.jsx'
import WelcomeModal from './WelcomeModal.jsx'
import { useCategories } from './useCategories.js'

const PAPER_TONES = ['paper-cream', 'paper-blue', 'paper-pink', 'paper-green', 'paper-yellow']
const WORLD_WIDTH = 4400
const WORLD_HEIGHT = 2600
const WORLD_CENTER = { x: WORLD_WIDTH / 2, y: WORLD_HEIGHT / 2 }
const INITIAL_ZOOM = 0.35
const LIKED_FAILURES_STORAGE_KEY = 'failure-liked-posts'
const toPersianDigits = (value) => String(value).replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])

function getLikedFailureCodes() {
  try {
    const storedCodes = JSON.parse(window.localStorage.getItem(LIKED_FAILURES_STORAGE_KEY) || '[]')
    return Array.isArray(storedCodes) ? storedCodes.filter((code) => typeof code === 'string') : []
  } catch {
    return []
  }
}

function toDisplayFailure(failure, index, categoryLabels = CATEGORY_LABELS_FA) {
  const sourcePosition = failure.mapPosition || failure.position || {}
  const rawX = Number(sourcePosition.x) || 0
  const rawY = Number(sourcePosition.y) || 0
  const date = failure.year ?? (failure.createdAt
    ? new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' }).format(new Date(failure.createdAt))
    : '—')
  const categoryKey = failure.category || 'other'

  return {
    ...failure,
    likes: Math.max(0, Number(failure.likes) || 0),
    author: failure.author?.isAnonymous ? 'ناشناس' : failure.author?.name || 'ناشناس',
    categoryKey,
    category: categoryLabels[categoryKey] || categoryLabels.other || CATEGORY_LABELS_FA.other,
    date: toPersianDigits(date),
    tone: PAPER_TONES[index % PAPER_TONES.length],
    rotation: `${Number(sourcePosition.rotation) || 0}deg`,
    position: {
      ...sourcePosition,
      x: WORLD_CENTER.x + Math.max(-5000, Math.min(5000, rawX)) * WORLD_WIDTH / 10000,
      y: WORLD_CENTER.y + Math.max(-5000, Math.min(5000, rawY)) * WORLD_HEIGHT / 10000,
    },
  }
}

function arrangeNotes(failures, viewport) {
  if (failures.length < 2) return failures

  const noteWidth = 280
  const noteHeight = 132
  const scale = INITIAL_ZOOM
  const visibleLeft = WORLD_CENTER.x - viewport.clientWidth / (2 * scale)
  const visibleTop = WORLD_CENTER.y - viewport.clientHeight / (2 * scale)
  const bounds = {
    minX: Math.max(0, visibleLeft + noteWidth + 12),
    maxX: Math.min(WORLD_WIDTH, visibleLeft + viewport.clientWidth / scale - 12),
    minY: Math.max(0, visibleTop + noteHeight / 2 + 12),
    maxY: Math.min(WORLD_HEIGHT, visibleTop + viewport.clientHeight / scale - noteHeight / 2 - 12),
  }
  const placed = []
  const positions = new Map()
  const orderedFailures = [...failures].sort((a, b) => a.code.localeCompare(b.code))

  for (const failure of orderedFailures) {
    const original = failure.position
    const base = {
      x: Math.max(bounds.minX, Math.min(bounds.maxX, original.x)),
      y: Math.max(bounds.minY, Math.min(bounds.maxY, original.y)),
    }
    let position = base
    let seed = 0
    for (const character of failure.code) seed = (seed * 31 + character.charCodeAt(0)) >>> 0
    const startAngle = (seed / 4294967296) * Math.PI * 2

    for (let attempt = 0; attempt < 65; attempt++) {
      if (attempt > 0) {
        const ring = Math.ceil(attempt / 8)
        const angle = startAngle + ((attempt - 1) % 8) * Math.PI / 4
        const radius = 120 + (ring - 1) * 88
        position = {
          x: Math.max(bounds.minX, Math.min(bounds.maxX, base.x + Math.cos(angle) * radius)),
          y: Math.max(bounds.minY, Math.min(bounds.maxY, base.y + Math.sin(angle) * radius)),
        }
      }

      const overlaps = placed.some((other) =>
        Math.abs(position.x - other.x) < noteWidth &&
        Math.abs(position.y - other.y) < noteHeight
      )
      if (!overlaps) break
    }

    placed.push(position)
    positions.set(failure.code, position)
  }

  return failures.map((failure) => ({
    ...failure,
    position: { ...failure.position, ...positions.get(failure.code) },
  }))
}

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

function Note({ failure, index, onOpen, onLike, liked, isLiking }) {
  const number = toPersianDigits(String(index + 1).padStart(2, '0'))
  const paperTones = [
    'bg-[#f0f0f0]',
    'bg-[#dedede]',
    'bg-[#f8f8f8]',
    'bg-[#d2d2d2]',
    'bg-[#e9e9e9]',
  ]

  return (
    <div
      className="group absolute z-[2] flex translate-x-[-100%] -translate-y-1/2 items-center gap-3 text-right transition duration-200 hover:z-10 max-[700px]:gap-[9px]"
      style={{
        left: `${failure.position.x}px`,
        top: `${failure.position.y}px`,
      }}
    >
      <button
        type="button"
        className="relative grid h-[38px] w-[38px] flex-none cursor-pointer place-items-center rounded-full border border-[#f5f5f5] bg-[#f5f5f5] p-0 font-sans text-[10px] font-bold leading-[1.1] text-[#111] shadow-[0_0_0_5px_rgba(255,255,255,0.11),0_5px_14px_rgba(0,0,0,0.48)] transition-[transform,box-shadow] duration-[180ms] after:absolute after:inset-[5px] after:rounded-full after:border after:border-[rgba(0,0,0,0.28)] after:content-[''] group-hover:scale-[1.12] group-hover:shadow-[0_0_0_7px_rgba(255,255,255,0.16),0_7px_18px_rgba(0,0,0,0.52)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[7px] focus-visible:outline-white max-[700px]:h-[33px] max-[700px]:w-[33px] max-[700px]:text-[8px]"
        onClick={() => onOpen(failure)}
        aria-label={`باز کردن یادداشت ${number}: ${failure.title}`}
      >
        {number}
      </button>
      <div style={{ rotate: failure.rotation, scale: failure.position.scale || 1 }} className={`flex min-h-[94px] min-w-[190px] max-w-[218px] flex-col justify-between gap-[5px] border border-[rgba(255,255,255,0.78)] px-[13px] py-[9px] text-[#111] shadow-[0_10px_26px_rgba(0,0,0,0.42),0_1px_2px_rgba(0,0,0,0.25)] transition-[border-color,box-shadow,transform] duration-[180ms] group-hover:-translate-y-[3px] group-hover:border-white group-hover:shadow-[0_16px_30px_rgba(0,0,0,0.52)] max-[700px]:min-h-[88px] max-[700px]:min-w-[174px] max-[700px]:max-w-[184px] max-[700px]:gap-[5px] max-[700px]:px-[10px] max-[700px]:py-[8px] ${paperTones[index % paperTones.length]}`}>
        <button
          type="button"
          className="flex w-full flex-col gap-[5px] border-0 bg-transparent p-0 text-right text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8a8069]"
          onClick={() => onOpen(failure)}
          aria-label={`باز کردن یادداشت ${number}: ${failure.title}`}
        >
          <span className="font-sans text-[8px] tracking-[0.02em] text-[#666] max-[700px]:text-[7px]">{failure.code}</span>
          <strong className="text-[13px] font-bold leading-[1.55] max-[700px]:text-[11px]">{failure.title}</strong>
        </button>
        <div className="flex items-center justify-between gap-2 border-t border-[rgba(0,0,0,0.1)] pt-[5px]">
          <span className="flex min-w-0 items-center gap-[6px] overflow-hidden whitespace-nowrap text-[9px] leading-[1.35] text-[#666] max-[700px]:gap-[4px] max-[700px]:text-[7px]">
            <span className="truncate">{failure.category}</span><i className="h-[3px] w-[3px] flex-none rounded-full bg-[#777]" /> <span className="flex-none">{failure.date}</span>
          </span>
          <button
            type="button"
            className={`inline-flex min-h-[24px] flex-none items-center gap-[4px] rounded-[3px] border-0 bg-transparent px-[4px] font-sans text-[9px] transition-[color,background] duration-[150ms] hover:bg-[rgba(0,0,0,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8a8069] disabled:opacity-70 max-[700px]:min-h-[22px] max-[700px]:gap-[3px] max-[700px]:px-[3px] max-[700px]:text-[8px] ${liked ? 'text-[#857755]' : 'text-[#9c917a]'}`}
            onClick={() => onLike(failure.code, liked)}
            disabled={isLiking}
            aria-pressed={liked}
            aria-label={liked ? `برداشتن لایک؛ ${toPersianDigits(failure.likes)} لایک` : `لایک کردن؛ ${toPersianDigits(failure.likes)} لایک`}
            title={liked ? 'برداشتن لایک' : 'لایک'}
          >
            <svg className="h-[13px] w-[13px] max-[700px]:h-[12px] max-[700px]:w-[12px]" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>
            <span>{toPersianDigits(failure.likes)}</span>
          </button>
        </div>
      </div>
    </div>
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.78)] px-4 py-6 backdrop-blur-[5px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <article className={`relative w-full max-w-xl rounded-[3px] border border-[rgba(0,0,0,0.25)] p-7 pt-12 text-[#111] shadow-[0_24px_68px_rgba(0,0,0,0.28)] sm:p-10 sm:pt-14 ${{
        'paper-cream': 'bg-[#f0f0f0]',
        'paper-blue': 'bg-[#dedede]',
        'paper-pink': 'bg-[#f8f8f8]',
        'paper-green': 'bg-[#d2d2d2]',
        'paper-yellow': 'bg-[#e9e9e9]',
      }[failure.tone] ?? 'bg-white'}`} role="dialog" aria-modal="true" aria-labelledby="failure-title">
        <button ref={closeRef} type="button" className="absolute left-4 top-4 grid h-[35px] w-[35px] place-items-center rounded-[3px] border border-[#bbb] bg-white text-[#333] hover:bg-[#111] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-current" onClick={onClose} aria-label="بستن">
          <Icon name="close" />
        </button>
        <p className="mb-6 font-sans text-[9px] tracking-[0.02em] text-[#777]">{failure.code}</p>
        <h2 id="failure-title" className="mb-4 font-kara text-[29px] font-light leading-[1.55] text-[#111]">{failure.title}</h2>
        <p className="whitespace-pre-line text-[14px] leading-[2.15] text-[#444]">{failure.story}</p>
        <div className="mt-[26px] flex flex-wrap items-center justify-between gap-3 border-t border-[#ddd] pt-[15px] text-[10px] text-[#666]">
          <span>{failure.category} <span className="px-1">·</span> {failure.date}</span>
          <span>{failure.author}</span>
        </div>
      </article>
    </div>
  )
}

function WallPage() {
  const categories = useCategories()
  const categoryLabels = useMemo(
    () => Object.fromEntries(categories.map(({ key, label }) => [key, label])),
    [categories]
  )
  const viewportRef = useRef(null)
  const dragRef = useRef(null)
  const searchInputRef = useRef(null)
  const [camera, setCamera] = useState({ x: 0, y: 0, scale: INITIAL_ZOOM })
  const [failures, setFailures] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [reloadVersion, setReloadVersion] = useState(0)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [activeFailure, setActiveFailure] = useState(null)
  const [likedFailureCodes, setLikedFailureCodes] = useState(getLikedFailureCodes)
  const [likingFailureCodes, setLikingFailureCodes] = useState(() => new Set())
  const likingFailureCodesRef = useRef(new Set())

  useEffect(() => {
    let isCurrent = true

    getApprovedFailures()
      .then((data) => {
        if (isCurrent) {
          const viewport = viewportRef.current
          const displayFailures = data.map((failure, index) => toDisplayFailure(failure, index, categoryLabels))
          setFailures(viewport ? arrangeNotes(displayFailures, viewport) : displayFailures)
        }
      })
      .catch(() => {
        if (isCurrent) setLoadError('دریافت روایت‌ها از پایگاه داده ممکن نشد. اتصال API را بررسی و دوباره تلاش کنید.')
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false)
      })

    return () => { isCurrent = false }
  }, [categoryLabels, reloadVersion])

  const retryLoadFailures = () => {
    setIsLoading(true)
    setLoadError('')
    setReloadVersion((version) => version + 1)
  }

  const likeFailure = async (code, wasLiked) => {
    if (likingFailureCodesRef.current.has(code)) return
    likingFailureCodesRef.current.add(code)
    setLikingFailureCodes((current) => new Set(current).add(code))

    try {
      const likes = wasLiked ? await removeLike(code) : await addLike(code)
      setFailures((current) => current.map((failure) => failure.code === code ? { ...failure, likes } : failure))
      setActiveFailure((current) => current?.code === code ? { ...current, likes } : current)
      setLikedFailureCodes((current) => {
        const next = wasLiked ? current.filter((likedCode) => likedCode !== code) : [...new Set([...current, code])]
        try {
          window.localStorage.setItem(LIKED_FAILURES_STORAGE_KEY, JSON.stringify(next))
        } catch {
          // Keep the updated like state for this page view if browser storage is unavailable.
        }
        return next
      })
    } catch {
      // Leave the control enabled so the visitor can retry if the request failed.
    } finally {
      likingFailureCodesRef.current.delete(code)
      setLikingFailureCodes((current) => {
        const next = new Set(current)
        next.delete(code)
        return next
      })
    }
  }

  useEffect(() => {
    const updateCamera = () => {
      const viewport = viewportRef.current
      if (!viewport) return
      const scale = INITIAL_ZOOM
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
    return matchesQuery && (category === 'all' || failure.categoryKey === category)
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
    const scale = INITIAL_ZOOM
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
  }

  const handleWheel = (event) => {
    event.preventDefault()
    const bounds = event.currentTarget.getBoundingClientRect()
    const deltaY = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? bounds.height : 1)
    if (!deltaY) return
    zoomAt(Math.exp(-deltaY * 0.0015), { x: event.clientX - bounds.left, y: event.clientY - bounds.top })
  }

  const openRandomFailure = () => {
    if (failures.length === 0) return
    const randomFailure = failures[Math.floor(Math.random() * failures.length)]
    setActiveFailure(randomFailure)
    setQuery('')
    setCategory('all')
    const viewport = viewportRef.current
    if (viewport) {
      setCamera((current) => ({
        ...current,
        x: viewport.clientWidth / 2 - randomFailure.position.x * current.scale,
        y: viewport.clientHeight / 2 - randomFailure.position.y * current.scale,
      }))
    }
  }

  return (
    <div dir="rtl" className="flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-[#141414] font-sans text-[#f1f1f1] [font-synthesis:none] [-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [text-rendering:optimizeLegibility] selection:bg-white selection:text-[#e3e3e3] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:scroll-auto motion-reduce:[&_*]:transition-none">
      <SiteHeader activePage="wall" onSearch={focusSearch} brandLabel="صفحهٔ اصلی شکست">
        <div className="flex min-w-0 items-center justify-end gap-2 sm:gap-4 max-[700px]:gap-2">
          <label className="flex h-10 w-[clamp(170px,19vw,245px)] items-center gap-2 rounded-[4px] border border-[#454545] bg-[#202020] px-3 text-white transition-[border-color,background] duration-[160ms] focus-within:border-[#929292] focus-within:bg-[#252525] max-[700px]:h-[38px] max-[700px]:w-[min(35vw,145px)] max-[700px]:px-[10px] max-[390px]:w-[88px]" aria-label="جست‌وجو در شکست‌ها">
            <Icon name="search" className="size-[17px] shrink-0" />
            <input
              ref={searchInputRef}
              id="search"
              className="min-w-0 flex-1 bg-transparent text-xs text-white outline-none placeholder:text-[#929292]"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="جست‌وجو در نقشه"
            />
          </label>
          <button type="button" onClick={openRandomFailure} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-[4px] border border-[#505050] bg-[#242424] px-[14px] text-[11px] font-bold text-[#dedede] transition-[color,background,transform] duration-[160ms] hover:-translate-y-px hover:border-[#eee] hover:bg-[#eee] hover:text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-current max-[700px]:h-[39px] max-[700px]:w-[39px] max-[700px]:justify-center max-[700px]:p-0 max-[390px]:h-[35px] max-[390px]:w-[35px]" aria-label="نمایش یک شکست تصادفی">
            <Icon name="shuffle" className="size-[15px]" />
            <span className="max-[700px]:hidden">شکست تصادفی</span>
          </button>
        </div>
      </SiteHeader>

      <main id="wall" className="relative flex min-h-0 flex-1 flex-col bg-[#141414] px-[clamp(18px,4.5vw,68px)] pb-[18px] max-[700px]:px-[15px] max-[700px]:pb-3">
        <section className="flex min-h-[157px] shrink-0 items-end justify-between gap-6 border-b border-[#333] py-[22px] pb-[19px] max-[700px]:min-h-[135px] max-[700px]:items-center max-[700px]:gap-3 max-[700px]:py-[15px] max-[700px]:pb-3">
          <div>
            <p className="mb-[9px] flex items-center gap-[9px] font-sans text-[9px] tracking-[0.02em] text-[#909090] max-[700px]:mb-[7px] max-[700px]:text-[8px]"><span className="inline-block h-[2px] w-[22px] bg-[#f1f1f1]" /> روایت‌هایی از آن‌چه نشد / دفترِ ۰۱</p>
            <h1 className="m-0 font-kara text-[clamp(32px,4.3vw,49px)] font-light leading-[1.35] tracking-[-0.045em] text-[#f1f1f1] max-[700px]:max-w-[460px] max-[700px]:text-[clamp(26px,7vw,36px)] max-[700px]:leading-[1.5] max-[390px]:text-[25px]">
              هر شکست، <em className="not-italic text-[#929292]">روایتی برای گفتن دارد</em>
            </h1>          </div>
          <div className="flex items-end gap-7 pb-[3px] max-[700px]:flex-none max-[700px]:pb-[2px]">
            <div className="flex items-baseline gap-[9px] whitespace-nowrap border-r border-[#454545] pr-[15px] max-[700px]:gap-[6px] max-[700px]:pr-[10px]" aria-live="polite" aria-atomic="true">
              <span className="font-sans text-[30px] tracking-normal text-[#f2f2f2] max-[700px]:text-[22px]">{toPersianDigits(String(visibleFailures.length).padStart(2, '0'))}</span>
              <small className="text-[9px] text-[#929292] max-[700px]:max-w-[52px] max-[700px]:whitespace-normal max-[700px]:text-[7px] max-[390px]:hidden">/ {toPersianDigits(String(failures.length).padStart(2, '0'))}</small>
            </div>
          </div>
        </section>

        <section className="relative mt-[14px] min-h-0 flex-1 max-[700px]:mt-[9px]" aria-label="نقشهٔ شکست‌ها">
          <div className="absolute inset-x-0 top-0 z-10 flex h-[43px] items-center justify-between max-[700px]:h-10">
            <div className="flex items-center gap-[9px] text-[10px] tracking-[0.01em] text-[#ececec] max-[700px]:gap-[6px] max-[700px]:text-[9px]">
              <span className="ml-[2px] h-2 w-2 rounded-full border-2 border-[#f0f0f0] bg-[#141414] shadow-[0_0_0_3px_#141414]" aria-hidden="true" />
              <span className="font-bold">نقشهٔ شکست‌ها</span>
              <span className="text-[#858585] max-[700px]:hidden">/</span>
              <span className="text-[#858585] max-[700px]:hidden">هر نشان، یک یادداشت</span>
            </div>
            <label className="flex items-center gap-[9px] text-[10px] text-[#ececec] max-[700px]:gap-[6px] max-[700px]:text-[9px]">
              <span className="max-[390px]:hidden">دسته‌ها</span>
              <select className="max-w-[140px] cursor-pointer rounded-[3px] border border-[#494949] bg-[#202020] px-[10px] py-[6px] text-[10px] text-[#f1f1f1] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1f1f1] max-[700px]:max-w-[118px] max-[700px]:px-[7px] max-[700px]:py-[5px] max-[700px]:text-[9px] [&_option]:bg-[#202020] [&_option]:text-[#f1f1f1]" value={category} onChange={(event) => setCategory(event.target.value)} aria-label="فیلتر شکست‎ها بر اساس دسته">
                <option value="all">همهٔ شکست‌ها</option>
                {categories.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
              </select>
            </label>
          </div>

          <div
            ref={viewportRef}
            className="absolute inset-x-0 top-[47px] bottom-0 isolate cursor-grab touch-none overflow-hidden border border-[#424242] bg-[#1b1b1b] [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px),radial-gradient(circle,rgba(255,255,255,0.13)_0.65px,transparent_0.9px),radial-gradient(ellipse_at_50%_47%,rgba(255,255,255,0.055),rgba(255,255,255,0)_72%)] [background-size:56px_56px,56px_56px,18px_18px,100%_100%] before:pointer-events-none before:absolute before:inset-0 before:z-0 before:border-[8px] before:border-[rgba(255,255,255,0.075)] before:content-[''] active:cursor-grabbing [&_*]:select-none max-[700px]:top-[43px]"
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
            <div className="absolute left-0 top-0" style={{ left: `${camera.x}px`, top: `${camera.y}px` }}>
              <div className="absolute left-0 top-0 h-[2600px] w-[4400px]" style={{ zoom: camera.scale }}>
                {visibleFailures.map((failure) => <Note key={failure.code} failure={failure} index={failures.indexOf(failure)} onOpen={setActiveFailure} onLike={likeFailure} liked={likedFailureCodes.includes(failure.code)} isLiking={likingFailureCodes.has(failure.code)} />)}
              </div>
            </div>
            {isLoading ? (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-[11px] px-8 text-center text-[13px] text-[#c2c2c2]">
                <p>در حال دریافت روایت‌ها…</p>
              </div>
            ) : loadError ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-[11px] px-8 text-center text-[13px] text-[#c2c2c2]" role="alert">
                <p>{loadError}</p>
                <button type="button" className="rounded-[3px] border border-[#e8e8e8] bg-[#e8e8e8] px-[14px] py-2 text-[10px] text-[#111] hover:bg-[#333] hover:text-white" onClick={retryLoadFailures}>
                  تلاش دوباره
                </button>
              </div>
            ) : failures.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-[11px] px-8 text-center text-[13px] text-[#c2c2c2]">
                <p>هنوز روایت تأییدشده‌ای روی دیوار نیست.</p>
                <a className="rounded-[3px] border border-[#e8e8e8] bg-[#e8e8e8] px-[14px] py-2 text-[10px] text-[#111] no-underline hover:bg-[#333] hover:text-white" href="/submit">
                  ثبت یک شکست
                </a>
              </div>
            ) : visibleFailures.length === 0 && (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-[11px] px-8 text-center text-[13px] text-[#c2c2c2]">
                <p>چیزی با این عبارت روی نقشه پیدا نشد.</p>
                <button type="button" className="pointer-events-auto rounded-[3px] border border-[#e8e8e8] bg-[#e8e8e8] px-[14px] py-2 text-[10px] text-[#111] hover:bg-[#333] hover:text-white" onClick={() => { setQuery(''); setCategory('all') }}>
                  پاک‌کردن جست‌وجو و فیلتر
                </button>
              </div>
            )}
          </div>

          <div className="pointer-events-none absolute bottom-[13px] left-[13px] z-10 flex items-center gap-2 max-[700px]:bottom-[9px] max-[700px]:left-[9px]">
            <div className="pointer-events-auto flex min-h-[38px] items-center rounded-[4px] border border-[#4b4b4b] bg-[rgba(19,19,19,0.94)] text-[#ededed] shadow-[0_5px_18px_rgba(0,0,0,0.35)]">
              <button type="button" className="grid h-9 w-9 place-items-center text-[#ddd] transition-[color,background] duration-[150ms] hover:bg-[#f1f1f1] hover:text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-current" onClick={() => zoomAt(1 / 1.12)} aria-label="کوچک‌نمایی"><Icon name="minus" /></button>
              <span className="min-w-[47px] text-center font-sans text-[10px] text-[#b7b7b7]">{toPersianDigits(Math.round(camera.scale * 100))}٪</span>
              <button type="button" className="grid h-9 w-9 place-items-center text-[#ddd] transition-[color,background] duration-[150ms] hover:bg-[#f1f1f1] hover:text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-current" onClick={() => zoomAt(1.12)} aria-label="بزرگ‌نمایی"><Icon name="plus" /></button>
            </div>
            <button type="button" className="pointer-events-auto grid h-[38px] w-[38px] place-items-center rounded-[4px] border border-[#4b4b4b] bg-[rgba(19,19,19,0.94)] text-[#ededed] shadow-[0_5px_18px_rgba(0,0,0,0.35)] transition-[color,background] duration-[150ms] hover:bg-[#f1f1f1] hover:text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-current max-[700px]:h-9 max-[700px]:w-9" onClick={resetCamera} aria-label="بازگشت به نمای اولیه">
              <Icon name="reset" />
            </button>
          </div>
          <p className="pointer-events-none absolute bottom-5 right-3 z-10 hidden text-[9px] text-[#aaa] sm:block max-[700px]:bottom-3 max-[700px]:right-[10px] max-[700px]:max-w-[125px] max-[700px]:text-left max-[700px]:text-[8px]">کشیدن: جابه‌جایی <span className="px-[5px] text-[#666]">·</span> اسکرول: زوم <span className="px-[5px] text-[#666]">·</span> کلیک: یادداشت</p>
        </section>
      </main>

      <SiteFooter />

      <FailureDialog failure={activeFailure} onClose={() => setActiveFailure(null)} />
    </div>
  )
}

function hasSeenWelcome() {
  if (typeof window === 'undefined') return true
  try {
    return window.localStorage.getItem('failure-welcome-seen') === 'true'
  } catch {
    return false
  }
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const [showWelcome, setShowWelcome] = useState(() => !hasSeenWelcome())

  const dismissWelcome = () => {
    try {
      window.localStorage.setItem('failure-welcome-seen', 'true')
    } catch {
      // Keep the dismissal for this page view if browser storage is unavailable.
    }
    setShowWelcome(false)
  }

  return (
    <>
      {path === '/about' ? <AboutPage /> : path === '/submit' ? <SubmissionPage /> : path === '/admin' ? <AdminPage /> : <WallPage />}
      {showWelcome && path === '/' && (
        <WelcomeModal
          aboutHref="/about"
          onClose={dismissWelcome}
        />
      )}
    </>
  )
}

export default App
