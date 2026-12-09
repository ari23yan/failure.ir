import { useEffect, useRef } from 'react'
import './WelcomeModal.css'

function WelcomeModal({ aboutHref, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    dialog.querySelector('a, button')?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="welcome-dialog"
      aria-labelledby="welcome-title"
      aria-describedby="welcome-description"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <button className="welcome-close" type="button" onClick={onClose} aria-label="بستن پیام">
        <span aria-hidden="true">×</span>
      </button>

      <p className="welcome-eyebrow">پیش از گشتن در دیوار</p>
      <h2 id="welcome-title">این بار قراره بر خلاف همیشه از شکست هامون بنویسیم</h2>
      <div id="welcome-description" className="welcome-copy">
        <p>
          failure.ir جایی برای روایت تجربه‌هایی است که آن‌طور که انتظار داشتیم پیش نرفتند.
          اینجا قرار نیست شکست‌ها را زیباتر از آنچه بودند نشان دهیم، از آن‌ها درس‌های اجباری بسازیم یا برایشان پایان خوشی بتراشیم.
          گاهی یک تجربه فقط باید روایت شود؛ همان‌طور که اتفاق افتاده است.
        </p>
      </div>

      <div className="welcome-actions">
        <a className="welcome-primary" href={aboutHref} onClick={onClose}>
          مطالعهٔ بخش دربارهٔ ما <span aria-hidden="true">←</span>
        </a>
        <a className="welcome-secondary" href="/#wall" onClick={onClose}>رفتن به دیوار</a>
      </div>
    </dialog>
  )
}

export default WelcomeModal
