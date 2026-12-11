
import { useEffect, useRef, useState } from 'react'
import { SiteFooter, SiteHeader } from './SiteChrome.jsx'
import './AboutPage.css'

const PRINCIPLES = [
  {
    number: '۰۱',
    title: 'بدون داوری',
    text: 'قرار نیست به کسی بگوییم کجای کار اشتباه کرده یا دفعهٔ بعد چه‌کار کند. هرکس داستان خودش را دارد.',
  },
  {
    number: '۰۲',
    title: 'به انتخاب خودت',
    text: 'بعضی حرف‌ها را راحت‌تر می‌شود وقتی کسی نمی‌داند گوینده کیست. انتخاب با خود توست.',
  },
  {
    number: '۰۳',
    title: 'نه برای اصلاح',
    text: 'اینجا قرار نیست برای شکست‌ها راه‌حل پیدا کنیم. فقط می‌خواهیم داستان‌ها شنیده شوند.',
  },
]

const WAVEFORM = [
  18, 27, 15, 36, 22, 46, 30, 58, 37, 25, 48, 67, 39, 52, 29, 72, 44, 32,
  57, 78, 43, 62, 34, 51, 84, 47, 31, 64, 40, 75, 49, 27, 59, 37, 70, 45,
  88, 54, 34, 63, 43, 78, 50, 30, 57, 38, 70, 44, 62, 33, 80, 48, 26, 55,
  39, 68, 46, 29, 59, 36, 74, 48, 22, 52, 35, 64, 42, 80, 48, 28, 58, 38,
  70, 44, 30, 61, 39, 77, 47, 27, 55, 36, 66, 43, 82, 49, 25, 58, 37, 71,
  45, 29, 62, 40, 75, 46, 32, 57, 38, 68, 43, 80, 50, 28, 60, 39, 73, 45,
  31, 66, 42, 84, 48, 26, 56, 36, 70, 44, 30, 63, 40, 78, 47, 24, 55, 35,
  67, 42, 81, 49, 29, 59, 38, 72, 45, 32, 64, 41, 77, 48, 27, 57, 36, 69,
  43, 83, 50, 30, 61, 39, 74, 46, 28, 58, 37, 70, 44, 85, 51, 25, 56, 35,
  68, 42, 79, 47, 31, 62, 40, 73, 45, 29, 59, 38, 76, 48, 26, 55, 36, 65,
]

function formatAudioTime(value) {
  if (!Number.isFinite(value) || value < 0) return '۰۰:۰۰'

  const minutes = Math.floor(value / 60)
  const seconds = Math.floor(value % 60)

  const toPersian = (number) =>
    String(number)
      .padStart(2, '0')
      .replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])

  return `${toPersian(minutes)}:${toPersian(seconds)}`
}

function AudioPlayer() {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [hasError, setHasError] = useState(false)

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setHasError(false)
      } catch {
        setHasError(true)
      }
      return
    }

    audio.pause()
  }

  const seek = (event) => {
    const nextTime = Number(event.target.value)

    if (!audioRef.current) return

    audioRef.current.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  return (
    <div className="voice-player">
      <div className="voice-cover">
        <img
          className="voice-cover-image"
          src="/book.jpg"
          alt="جلد کتاب در ستایش شکست"
        />
      </div>

      <div className="voice-player-content">
        <div className="voice-player-label">
          <span className="voice-live-dot" />
          <span>یک مکث برای شنیدن</span>
          <span className="voice-track-number" dir="ltr">
            TRACK 01
          </span>
        </div>

        <h2 className="voice-title">در ستایشِ شکست</h2>

        <p className="voice-description">
          بخش‌هایی از کتاب «در ستایش شکست»
        </p>

        <p className="voice-speaker">
          گوینده <strong>ویسی</strong>
        </p>

        <div className="voice-timeline" dir="ltr">
          <div className="voice-waveform" aria-hidden="true">
            {WAVEFORM.map((height, index) => (
              <span
                key={index}
                className={
                  (index / WAVEFORM.length) * 100 <= progress
                    ? 'is-played'
                    : ''
                }
                style={{ height: `${height}%` }}
              />
            ))}
          </div>

          <input
            className="voice-seek"
            dir="ltr"
            aria-label="جابه‌جایی در فایل صوتی"
            type="range"
            min="0"
            max={duration || 1}
            step="0.1"
            value={Math.min(currentTime, duration || 1)}
            onChange={seek}
            style={{ '--voice-progress': `${progress}%` }}
          />
        </div>

        <div className="voice-times" dir="ltr">
          <span>{formatAudioTime(currentTime)}</span>
          <span>{formatAudioTime(duration)}</span>
        </div>

        <div className="voice-controls" dir="ltr">
          <button
            className="voice-play-button"
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'مکث در پخش' : 'پخش فایل صوتی'}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M8 5h3v14H8zM14 5h3v14h-3z"
                  fill="currentColor"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M8 5.8v12.4c0 .7.8 1.1 1.4.7l9.2-6.2a.9.9 0 0 0 0-1.4l-9.2-6.2c-.6-.4-1.4 0-1.4.7Z"
                  fill="currentColor"
                />
              </svg>
            )}
          </button>

          <span className="voice-control-hint" dir="rtl">
            {isPlaying ? 'در حال پخش' : 'برای شنیدن، پخش را بزنید'}
          </span>

          <span className="voice-format" dir="ltr">
            MP3 <i /> 01
          </span>
        </div>

        <p className="voice-error" role="status" aria-live="polite">
          {hasError
            ? 'پخش فایل صوتی ممکن نشد. لطفاً دوباره تلاش کنید.'
            : ''}
        </p>

        <audio
          ref={audioRef}
          preload="metadata"
          src="/FailureVoice.mp3"
          onLoadedMetadata={(event) =>
            setDuration(event.currentTarget.duration)
          }
          onDurationChange={(event) =>
            setDuration(event.currentTarget.duration)
          }
          onTimeUpdate={(event) =>
            setCurrentTime(event.currentTarget.currentTime)
          }
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onError={() => setHasError(true)}
        />
      </div>
    </div>
  )
}

function AboutPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'دربارهٔ شکست — failure.ir'

    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <div className="about-page" dir="rtl">
      <SiteHeader activePage="about" />

      <main className="about-main">
        {/* Audio section */}
        <section
          id="listen"
          className="about-listen"
          aria-labelledby="listen-title"
        >
          <div className="about-section-heading">
            <div>
              <p className="about-section-kicker">
                چیزی برای شنیدن <span>·</span>
              </p>

              <h2 id="listen-title">چند دقیقه گوش کن.</h2>
            </div>
          </div>

          <AudioPlayer />
        </section>

        {/* Reading section */}
        <section
          className="about-reading"
          aria-labelledby="reading-title"
        >
          <div className="about-reading-heading">
            <p className="about-section-kicker">
              چیزی برای خواندن <span>·</span>
            </p>

            <h2 id="reading-title">شکست، از نزدیک.</h2>

            <p>
              از کتاب «در ستایش شکست» نوشتهٔ کاستیکا براداتان
            </p>
          </div>

          <article className="about-reading-copy">
            <blockquote>
              همۀ ما به دنیا آمده‌ایم که شکست بخوریم. تا دم مرگ
              تمرین شکست می‌کنیم و ادامۀ کار را به دیگران می‌سپاریم.
              شکست هم مثل گناه می‌تواند ننگین باشد و اعتراف به آن
              ما را خجالت‌زده کند. شکست زشت هم هست. به همان زشتی
              گناه. شکست می‌تواند به اندازۀ خود زندگی بی‌رحم و
              خانمان‌برانداز باشد. اما شکست معمولاً به اندازۀ کافی
              بررسی نمی‌شود، کلاً نادیده انگاشته می‌شود یا حتی
              بدتر، به دست مرشدهای خودیاری و بازاریابان و امثالهم
              به چیزی مد روز تبدیل می‌شود. همۀ این گروه‌ها با
              تلاش‌های جدی‌شان برای عوض کردن تصویر شکست و قالب
              کردنش به مشتری به عنوان پلۀ موفقیت، مضحکه‌ای از این
              مفهوم ساخته‌اند. پرسش این‌جاست که چگونه شکست واقعی
              را از شکستی قلابی که در بساط مرشدان خودیاری پیدا
              می‌شود، تشخیص بدهیم. جواب ساده است: شکست همیشه به
              فروتنی منجر می‌شود. اگر نشد، شکست واقعی نیست. و این
              همان موضوعی است که کاستیکا براداتان در مجموعۀ
              «در ستایش شکست» سعی دارد در موردش صحبت کند.
            </blockquote>
          </article>
        </section>

        {/* About section */}
        <section
          className="about-meaning"
          aria-labelledby="meaning-title"
        >
          <div className="about-meaning-heading">
            <p className="about-section-kicker">
              دربارهٔ failure.ir<span>·</span>
            </p>

            <h2 id="meaning-title">
              گاهی یک شکست،
              <br />
              <span>فقط یک شکست است.</span>
            </h2>
          </div>

          <div className="about-meaning-copy">
            <p>
              همه‌چیز آن‌طور که می‌خواستیم پیش نرفت. بعضی چیزها را از دست دادیم،
              بعضی چیزها را نیمه‌کاره رها کردیم و بعضی اتفاق‌ها هیچ‌وقت آن‌طور
              که انتظار داشتیم تمام نشدند. بعضی از آن‌ها هنوز با ما هستند؛
              در خاطره‌ها، در تصمیم‌های نگرفته و در فکرهایی که گاهی بی‌دعوت برمی‌گردند.
            </p>

            <p>
              شاید همیشه نتوان برای آنچه اتفاق افتاده توضیحی پیدا کرد.
              شاید بعضی شکست‌ها نه جبرانی داشته باشند، نه پایانی روشن و
              نه حتی درسی برای آموختن.
            </p>

            <p>
              این پروژه تلاشی است برای ثبت همین تجربه‌ها؛ آن‌هایی که معمولاً
              جایی در روایت‌های معمول زندگی ندارند. اینجا قرار نیست کسی قهرمان
              داستانش باشد. قرار نیست همه‌چیز به امید، تغییر یا شروعی دوباره ختم شود.
            </p>

            <p>
              اما شاید خواندن تجربه‌ای شبیه به تجربهٔ خودمان، شنیدن حرف‌هایی
              که هیچ‌وقت نتوانسته‌ایم به زبان بیاوریم، یا فقط دانستن اینکه
              کسی در جایی دیگر چیزی شبیه ما را از سر گذرانده، کمی از سنگینی
              آنچه با خود حمل می‌کنیم کم کند. گاهی برای آرام‌تر شدن، نه به
              راه‌حل نیاز داریم، نه به نصیحت. گاهی همین که بدانیم در تجربه‌کردن
              بعضی از این احساس‌ها تنها نیستیم، کافی است.
            </p>

            <p>
              گاهی یک اتفاق فقط اتفاق است. و یک شکست، فقط یک شکست.
            </p>

            <p className="about-meaning-reference">
              این پروژه با الهام از کتاب در ستایش شکست
              (<em>In Praise of Failure</em>)، نوشتهٔ کاستیکا براداتان شکل گرفته است.
            </p>
          </div>
        </section>
        {/* Principles section */}
        <section
          className="about-principles"
          aria-label="اصول failure.ir"
        >
          {PRINCIPLES.map((item) => (
            <article
              className="about-principle"
              key={item.number}
            >


              <h3>{item.title}</h3>

              <p>{item.text}</p>
            </article>
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

export default AboutPage
