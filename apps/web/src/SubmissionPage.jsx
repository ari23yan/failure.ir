
import { useEffect, useState } from 'react'
import {
  LIMITS,
  validateFailureSubmission,
} from '@failure-ir/shared'

import { SiteFooter, SiteHeader } from './SiteChrome.jsx'
import BrandMark from './BrandMark.jsx'
import { getApiErrorMessage } from './api/errorMessage.js'
import { submitFailure } from './api/failures.js'
import { useCategories } from './useCategories.js'
import './SubmissionPage.css'

const INITIAL_FORM = {
  title: '',
  story: '',
  category: '',
  name: '',
}

function SubmissionPage() {
  const categories = useCategories()
  const [form, setForm] = useState(INITIAL_FORM)
  const [isAnonymous, setIsAnonymous] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submission, setSubmission] = useState(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'ثبت تجربه — failure.ir'

    return () => {
      document.title = previousTitle
    }
  }, [])

  const updateField = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value,
    }))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!isAnonymous && !form.name.trim()) {
      setError('قبل از ارسال، نامی که می‌خواهی نمایش داده شود وارد کن.')
      return
    }

    const payload = {
      title: form.title,
      story: form.story,
      category: form.category,
      isAnonymous,
      name: isAnonymous ? '' : form.name.trim(),
    }

    const validation = validateFailureSubmission(payload)

    if (!validation.valid) {
      setError(validation.errors.join('، '))
      return
    }

    setIsSubmitting(true)

    try {
      const result = await submitFailure(payload)
      setSubmission(result)
    } catch (requestError) {
      setError(
        getApiErrorMessage(
          requestError,
          'ارسال نوشته انجام نشد. کمی بعد دوباره امتحان کن.',
        ),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const startAnotherSubmission = () => {
    setForm(INITIAL_FORM)
    setIsAnonymous(true)
    setSubmission(null)
    setError('')
  }

  return (
    <div className="submission-page" dir="rtl">
      <SiteHeader activePage="submit" />

      <main className="submission-main">
        <section
          className="submission-intro"
          aria-labelledby="submission-title"
        >
          <p className="submission-eyebrow">
            <span />
            فرم ثبت شکست
          </p>
          <h1 id="submission-title">از تجربه‌ات بگو</h1>
          <p>
            از چیزی بنویس که آن‌طور که می‌خواستی پیش نرفت. لازم نیست روایتت کامل باشد، لازم نیست از آن نتیجه‌ای گرفته باشی یا حتی بدانی چطور باید درباره‌اش حرف بزنی.
          </p>
        </section>

        {submission ? (
          <section
            className="submission-success"
            role="status"
            aria-live="polite"
          >
            <span
              className="submission-success-mark"
              aria-hidden="true"
            >
              ✓
            </span>

            <p className="submission-eyebrow">
              به دستمان رسید
            </p>

            <h2>ممنون که نوشتی.</h2>

            <p className="submission-success-copy">
              نوشته‌ات ثبت شد و برای بررسی فرستاده شد.
              اگر تأیید شود، به دیوار اضافه خواهد شد.
            </p>

            {submission.code && (
              <p className="submission-code">
                کد پیگیری
                {' '}
                <strong dir="ltr">{submission.code}</strong>
              </p>
            )}

            <div className="submission-success-actions">
              <a href="/">بازگشت به دیوار</a>

              <button
                type="button"
                onClick={startAnotherSubmission}
              >
                نوشتن متن تازه
              </button>
            </div>
          </section>
        ) : (
          <div className="submission-layout">
            <form
              className="submission-form"
              onSubmit={handleSubmit}
            >
              <div className="submission-form-heading">
                <span>روایت تازه</span>
                <span>تا {LIMITS.STORY_MAX} نویسه</span>
              </div>

              <label className="submission-field">
                <span>
                  عنوان

                </span>

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={updateField('title')}
                  minLength={LIMITS.TITLE_MIN}
                  maxLength={LIMITS.TITLE_MAX}
                  autoComplete="off"
                  placeholder="یک عنوان کوتاه برای روایتت"
                  required
                />

                <small>
                  {form.title.length} / {LIMITS.TITLE_MAX}
                </small>
              </label>

              <label className="submission-field">
                <span>
                  متن
                </span>

                <textarea
                  name="story"
                  value={form.story}
                  onChange={updateField('story')}
                  minLength={LIMITS.STORY_MIN}
                  maxLength={LIMITS.STORY_MAX}
                  rows="7"
                  placeholder="چی شد؟ از تجربه‌ای بنویس که دوست داری با دیگران به اشتراک بگذاری."
                  required
                />

                <small>
                  {form.story.length} / {LIMITS.STORY_MAX}
                </small>
              </label>

              <button
                className="submission-ai-review"
                type="button"
                disabled
                aria-describedby="submission-ai-review-status"
              >
                <span className="submission-ai-review-icon" aria-hidden="true">✦</span>
                <span>بازبینی متن با هوش مصنوعی</span>
                <span className="submission-ai-review-status" id="submission-ai-review-status">
                  به‌زودی
                </span>
              </button>

              <div className="submission-row">
                <label className="submission-field">
                  <span>
                    دسته‌بندی
                  </span>

                  <div className="submission-select-wrap">
                    <select
                      className={form.category ? 'has-value' : ''}
                      name="category"
                      value={form.category}
                      onChange={updateField('category')}
                      required
                    >
                      <option value="" disabled>
                        انتخاب دسته‌بندی
                      </option>

                      {categories.map((category) => (
                        <option key={category.key} value={category.key}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                    <span className="submission-select-chevron" aria-hidden="true" />
                  </div>
                </label>

                <div className="submission-anonymous-control">
                  <label className="submission-checkbox">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(event) =>
                        setIsAnonymous(event.target.checked)
                      }
                    />

                    <span
                      className="submission-checkbox-ui"
                      aria-hidden="true"
                    />

                    <span>ترجیح می‌دهم ناشناس بمانم</span>
                  </label>

                  <label
                    className={`submission-field submission-name-field${isAnonymous ? ' is-anonymous' : ''}`}
                    aria-hidden={isAnonymous}
                  >
                    <span>نام</span>

                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={updateField('name')}
                      maxLength={LIMITS.NAME_MAX}
                      autoComplete="name"
                      placeholder="نام یا نام مستعار"
                      disabled={isAnonymous}
                      required={!isAnonymous}
                    />
                  </label>
                </div>
              </div>

              {error && (
                <p className="submission-error" role="alert">
                  {error}
                </p>
              )}

              <div className="submission-form-footer">
                <button type="submit" disabled={isSubmitting}>
                  {isSubmitting
                    ? 'در حال ارسال...'
                    : 'ارسال'}
                </button>
              </div>
            </form>

            <aside className="submission-aside">
              <BrandMark className="submission-aside-logo" alt="نشان شکست" />
              <div className="submission-aside-note">
                <h2>قبل از انتشار، یک بررسی کوتاه</h2>
                <p>
                  نوشته‌ها پیش از اضافه‌شدن به دیوار بررسی می‌شوند. بعد از
                  تأیید، در دسترس دیگران قرار می‌گیرند.
                </p>
              </div>
            </aside>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}

export default SubmissionPage
