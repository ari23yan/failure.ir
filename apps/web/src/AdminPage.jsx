import { useCallback, useEffect, useMemo, useState } from 'react'
import { CATEGORIES, CATEGORY_LABELS_FA } from '@failure-ir/shared'
import {
  createAdminCategory,
  deleteAdminCategory,
  deleteAdminFailure,
  getAdminCategories,
  getAdminFailures,
  getAdminReports,
  loginAdmin,
  updateAdminFailure,
  updateAdminReport,
} from './api/admin.js'
import { getApiErrorMessage } from './api/errorMessage.js'
import './AdminPage.css'

const ADMIN_TOKEN_KEY = 'failure-ir-admin-token'
const PAGE_SIZE = 12

const STATUS_FILTERS = [
  { value: 'pending', label: 'در انتظار بررسی' },
  { value: 'approved', label: 'منتشرشده' },
  { value: 'rejected', label: 'ردشده' },
  { value: 'archived', label: 'بایگانی‌شده' },
  { value: 'all', label: 'همه نوشته‌ها' },
]

const STATUS_LABELS = {
  pending: 'در انتظار بررسی',
  approved: 'منتشرشده',
  rejected: 'ردشده',
  archived: 'بایگانی‌شده',
}

const REPORT_LABELS = {
  spam: 'هرزنامه',
  harassment: 'آزار و اذیت',
  personal_info: 'اطلاعات شخصی',
  illegal_content: 'محتوای غیرقانونی',
  hate_speech: 'نفرت‌پراکنی',
  sexual_content: 'محتوای نامناسب',
  other: 'سایر',
}

const DEFAULT_CATEGORIES = CATEGORIES.map((key) => ({ key, label: CATEGORY_LABELS_FA[key] || key, isSystem: true }))

function formatDate(value) {
  if (!value) return 'تاریخ نامشخص'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'تاریخ نامشخص'
  return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeStyle: 'short' }).format(date)
}

function toPersianDigits(value) {
  return String(value).replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])
}

function AdminPage() {
  const [token, setToken] = useState(() => window.sessionStorage.getItem(ADMIN_TOKEN_KEY) ?? '')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [tab, setTab] = useState('overview')
  const [statusFilter, setStatusFilter] = useState('pending')
  const [reportFilter, setReportFilter] = useState('open')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [queue, setQueue] = useState(null)
  const [reports, setReports] = useState(null)
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES)
  const [counts, setCounts] = useState({ pending: null, approved: null, rejected: null, archived: null, reports: null })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [workingId, setWorkingId] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [categoryName, setCategoryName] = useState('')
  const [isAddingCategory, setIsAddingCategory] = useState(false)
  const [editingFailure, setEditingFailure] = useState(null)

  const categoryLabels = useMemo(
    () => Object.fromEntries(categories.map((category) => [category.key, category.label])),
    [categories]
  )

  const handleRequestError = useCallback((requestError, fallback) => {
    if (requestError?.response?.status === 401) {
      window.sessionStorage.removeItem(ADMIN_TOKEN_KEY)
      setToken('')
      setQueue(null)
      setReports(null)
      setLoginError('نشست مدیریتی تمام شده است. دوباره وارد شوید.')
      return
    }
    setError(getApiErrorMessage(requestError, fallback))
  }, [])

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'اتاق مدیریت — failure.ir'
    return () => { document.title = previousTitle }
  }, [])

  useEffect(() => {
    if (!token) return undefined
    let isCurrent = true
    getAdminCategories(token)
      .then((result) => { if (isCurrent) setCategories(result) })
      .catch((requestError) => { if (isCurrent) handleRequestError(requestError, 'دریافت دسته‌بندی‌ها انجام نشد.') })
    return () => { isCurrent = false }
  }, [handleRequestError, token, refreshKey])

  useEffect(() => {
    if (!token) return undefined
    let isCurrent = true
    Promise.all([
      ...['pending', 'approved', 'rejected', 'archived'].map((status) =>
        getAdminFailures(token, { status, page: 1, limit: 1 }).then((result) => [status, result.total])
      ),
      getAdminReports(token, { status: 'open', page: 1, limit: 1 }).then((result) => ['reports', result.total]),
    ])
      .then((results) => {
        if (isCurrent) setCounts(Object.fromEntries(results))
      })
      .catch((requestError) => { if (isCurrent) handleRequestError(requestError, 'دریافت آمار پنل انجام نشد.') })
    return () => { isCurrent = false }
  }, [handleRequestError, token, refreshKey])

  useEffect(() => {
    if (!token || tab !== 'posts') return undefined
    let isCurrent = true
    setIsLoading(true)
    setError('')
    const params = { page, limit: PAGE_SIZE }
    if (statusFilter !== 'all') params.status = statusFilter
    if (categoryFilter !== 'all') params.category = categoryFilter
    if (query.trim()) params.q = query.trim()

    getAdminFailures(token, params)
      .then((result) => { if (isCurrent) setQueue(result) })
      .catch((requestError) => { if (isCurrent) handleRequestError(requestError, 'گرفتن فهرست نوشته‌ها انجام نشد.') })
      .finally(() => { if (isCurrent) setIsLoading(false) })
    return () => { isCurrent = false }
  }, [categoryFilter, handleRequestError, page, query, refreshKey, statusFilter, tab, token])

  useEffect(() => {
    if (!token || tab !== 'reports') return undefined
    let isCurrent = true
    setIsLoading(true)
    setError('')
    getAdminReports(token, { status: reportFilter, page, limit: PAGE_SIZE })
      .then((result) => { if (isCurrent) setReports(result) })
      .catch((requestError) => { if (isCurrent) handleRequestError(requestError, 'گرفتن گزارش‌ها انجام نشد.') })
      .finally(() => { if (isCurrent) setIsLoading(false) })
    return () => { isCurrent = false }
  }, [handleRequestError, page, refreshKey, reportFilter, tab, token])

  const handleLogin = async (event) => {
    event.preventDefault()
    setLoginError('')
    setIsLoggingIn(true)
    try {
      const result = await loginAdmin({ username: username.trim(), password })
      window.sessionStorage.setItem(ADMIN_TOKEN_KEY, result.token)
      setPassword('')
      setToken(result.token)
    } catch (requestError) {
      setLoginError(getApiErrorMessage(requestError, 'ورود انجام نشد. نام کاربری و گذرواژه را بررسی کن.'))
    } finally {
      setIsLoggingIn(false)
    }
  }

  const refresh = () => setRefreshKey((current) => current + 1)

  const changeFailureStatus = async (failure, nextStatus) => {
    setWorkingId(failure._id)
    setError('')
    setNotice('')
    try {
      await updateAdminFailure(token, failure._id, { status: nextStatus })
      setNotice(nextStatus === 'approved' ? 'نوشته تأیید و منتشر شد.' : 'وضعیت نوشته به‌روز شد.')
      refresh()
    } catch (requestError) {
      handleRequestError(requestError, 'تغییر وضعیت نوشته انجام نشد.')
    } finally {
      setWorkingId('')
    }
  }

  const removeFailure = async (failure) => {
    if (!window.confirm(`نوشتهٔ «${failure.title}» برای همیشه حذف شود؟`)) return
    setWorkingId(failure._id)
    setError('')
    setNotice('')
    try {
      await deleteAdminFailure(token, failure._id)
      setNotice('نوشته حذف شد.')
      refresh()
    } catch (requestError) {
      handleRequestError(requestError, 'حذف نوشته انجام نشد.')
    } finally {
      setWorkingId('')
    }
  }

  const saveFailure = async (event) => {
    event.preventDefault()
    setWorkingId(editingFailure._id)
    setError('')
    try {
      await updateAdminFailure(token, editingFailure._id, {
        title: editingFailure.title,
        story: editingFailure.story,
        category: editingFailure.category,
      })
      setEditingFailure(null)
      setNotice('ویرایش نوشته ذخیره شد.')
      refresh()
    } catch (requestError) {
      handleRequestError(requestError, 'ذخیرهٔ ویرایش انجام نشد.')
    } finally {
      setWorkingId('')
    }
  }

  const addCategory = async (event) => {
    event.preventDefault()
    setIsAddingCategory(true)
    setError('')
    try {
      await createAdminCategory(token, categoryName)
      setCategoryName('')
      setNotice('دسته‌بندی تازه اضافه شد و در فرم ثبت نوشته هم نمایش داده می‌شود.')
      refresh()
    } catch (requestError) {
      handleRequestError(requestError, 'افزودن دسته‌بندی انجام نشد.')
    } finally {
      setIsAddingCategory(false)
    }
  }

  const removeCategory = async (category) => {
    if (!window.confirm(`دستهٔ «${category.label}» حذف شود؟ نوشته‌های این دسته به «سایر» منتقل می‌شوند.`)) return
    setWorkingId(category.key)
    setError('')
    try {
      await deleteAdminCategory(token, category.key)
      if (categoryFilter === category.key) setCategoryFilter('all')
      setNotice('دسته‌بندی حذف شد.')
      refresh()
    } catch (requestError) {
      handleRequestError(requestError, 'حذف دسته‌بندی انجام نشد.')
    } finally {
      setWorkingId('')
    }
  }

  const handleReport = async (report, status) => {
    setWorkingId(report._id)
    setError('')
    try {
      await updateAdminReport(token, report._id, status)
      setNotice(status === 'dismissed' ? 'گزارش رد شد.' : 'گزارش رسیدگی‌شده علامت خورد.')
      refresh()
    } catch (requestError) {
      handleRequestError(requestError, 'به‌روزرسانی گزارش انجام نشد.')
    } finally {
      setWorkingId('')
    }
  }

  const logout = () => {
    window.sessionStorage.removeItem(ADMIN_TOKEN_KEY)
    setToken('')
    setQueue(null)
    setReports(null)
    setNotice('')
    setError('')
  }

  const selectTab = (nextTab) => {
    setTab(nextTab)
    setPage(1)
    setError('')
    setNotice('')
  }

  if (!token) {
    return (
      <div className="admin-page admin-login-page" dir="rtl">
        <a className="admin-back-link" href="/">← بازگشت به failure.ir</a>
        <main className="admin-login-wrap">
          <aside className="admin-login-brand">
            <span className="admin-brand-mark">ف</span>
            <p className="admin-login-kicker">FAILURE.IR <i /> MANAGEMENT</p>
            <div className="admin-orbit" aria-hidden="true"><i /><i /><i /><b>۰۱</b></div>
            <div className="admin-login-manifesto">
              <span>اتاق مدیریت</span>
              <h1>هر روایت،<br />با دقت شنیده می‌شود.</h1>
              <p>از همین‌جا نوشته‌ها را بررسی و آرشیو را مدیریت کن.</p>
            </div>
          </aside>
          <form className="admin-login-form" onSubmit={handleLogin}>
            <p className="admin-section-kicker">خوش آمدی</p>
            <h2>ورود به پنل</h2>
            <p className="admin-login-copy">برای ادامه، اطلاعات حساب مدیریتی را وارد کن.</p>
            <label className="admin-form-field">
              <span>نام کاربری</span>
              <input type="text" name="username" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required />
            </label>
            <label className="admin-form-field">
              <span>گذرواژه</span>
              <input type="password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
            </label>
            {loginError && <p className="admin-alert admin-alert-error" role="alert">{loginError}</p>}
            <button className="admin-primary-button admin-login-submit" type="submit" disabled={isLoggingIn}>
              {isLoggingIn ? 'در حال ورود…' : 'ورود امن'} <span aria-hidden="true">←</span>
            </button>
            <small className="admin-login-footnote">نشست پنل تا پایان همین جلسهٔ مرورگر فعال می‌ماند.</small>
          </form>
        </main>
      </div>
    )
  }

  return (
    <div className="admin-page" dir="rtl">
      <aside className="admin-sidebar">
        <a className="admin-sidebar-brand" href="/" aria-label="بازگشت به failure.ir">
          <span className="admin-brand-mark">ف</span>
          <span><strong>شکست</strong><small>اتاق مدیریت</small></span>
        </a>
        <div className="admin-sidebar-rule" />
        <p className="admin-sidebar-label">فضای کاری</p>
        <nav className="admin-nav" aria-label="بخش‌های پنل">
          <button className={tab === 'overview' ? 'active' : ''} type="button" onClick={() => selectTab('overview')}><span>◫</span> نمای کلی</button>
          <button className={tab === 'posts' ? 'active' : ''} type="button" onClick={() => selectTab('posts')}><span>▤</span> نوشته‌ها <i>{counts.pending ?? '—'}</i></button>
          <button className={tab === 'categories' ? 'active' : ''} type="button" onClick={() => selectTab('categories')}><span>⌗</span> دسته‌بندی‌ها</button>
          <button className={tab === 'reports' ? 'active' : ''} type="button" onClick={() => selectTab('reports')}><span>⚑</span> گزارش‌ها <i>{counts.reports ?? '—'}</i></button>
        </nav>
        <div className="admin-sidebar-bottom">
          <a href="/" target="_blank" rel="noreferrer">مشاهدهٔ سایت <span>↗</span></a>
          <button type="button" onClick={logout}>خروج از پنل <span>↙</span></button>
          <small>مدیریت failure.ir</small>
        </div>
      </aside>

      <main className="admin-workspace">
        <header className="admin-topbar">
          <div><span className="admin-live-dot" /> فضای خصوصی مدیر</div>
          <button type="button" onClick={refresh} aria-label="تازه‌سازی اطلاعات">↻ <span>تازه‌سازی</span></button>
        </header>

        <div className="admin-content">
          <div className="admin-page-title">
            <div>
              <p className="admin-section-kicker">مدیریت محتوا <span> / </span> {tab === 'overview' ? 'نمای کلی' : tab === 'posts' ? 'نوشته‌ها' : tab === 'categories' ? 'دسته‌بندی‌ها' : 'گزارش‌ها'}</p>
              <h1>{tab === 'overview' ? 'سلام، مدیر.' : tab === 'posts' ? 'آرشیو نوشته‌ها' : tab === 'categories' ? 'دسته‌بندی‌ها' : 'گزارش‌های کاربران'}</h1>
              <p>{tab === 'overview' ? 'وضعیت کلی آرشیو و کارهای باقی‌مانده را ببین.' : tab === 'posts' ? 'نوشته‌ها را بررسی، ویرایش، منتشر یا حذف کن.' : tab === 'categories' ? 'دسته‌بندی‌های فرم ثبت و آرشیو را مدیریت کن.' : 'گزارش‌ها را بررسی و نتیجهٔ رسیدگی را ثبت کن.'}</p>
            </div>
            <span className="admin-date-chip">{new Intl.DateTimeFormat('fa-IR', { dateStyle: 'full' }).format(new Date())}</span>
          </div>

          {notice && <p className="admin-alert admin-alert-success" role="status">{notice}<button type="button" onClick={() => setNotice('')} aria-label="بستن">×</button></p>}
          {error && <p className="admin-alert admin-alert-error" role="alert">{error}<button type="button" onClick={() => setError('')} aria-label="بستن">×</button></p>}

          {tab === 'overview' && (
            <section className="admin-overview">
              <div className="admin-stat-grid">
                <StatCard label="در انتظار بررسی" value={counts.pending} note="نیازمند تصمیم مدیر" icon="◷" tone="amber" onClick={() => { setStatusFilter('pending'); selectTab('posts') }} />
                <StatCard label="منتشرشده" value={counts.approved} note="قابل مشاهده روی دیوار" icon="✓" tone="green" onClick={() => { setStatusFilter('approved'); selectTab('posts') }} />
                <StatCard label="آرشیو و سایر وضعیت‌ها" value={Number(counts.rejected || 0) + Number(counts.archived || 0)} note="ردشده یا بایگانی‌شده" icon="▤" tone="blue" onClick={() => { setStatusFilter('all'); selectTab('posts') }} />
                <StatCard label="گزارش باز" value={counts.reports} note="منتظر رسیدگی" icon="⚑" tone="rose" onClick={() => selectTab('reports')} />
              </div>
              <div className="admin-overview-bottom">
                <div className="admin-panel-card admin-welcome-card">
                  <span className="admin-welcome-icon">ف</span>
                  <div><p className="admin-section-kicker">راهنمای کوتاه</p><h2>یک تصمیم کوچک، یک آرشیو امن‌تر.</h2><p>نوشته‌های تازه در صف بررسی می‌آیند. می‌توانی متن را ویرایش کنی، آن را منتشر کنی یا برای همیشه حذفش کنی.</p></div>
                </div>
                <div className="admin-panel-card admin-quick-card">
                  <p className="admin-section-kicker">میان‌بر</p>
                  <button type="button" onClick={() => { setStatusFilter('pending'); selectTab('posts') }}>رفتن به صف بررسی <span>←</span></button>
                  <button type="button" onClick={() => selectTab('categories')}>مدیریت دسته‌بندی‌ها <span>←</span></button>
                  <button type="button" onClick={() => selectTab('reports')}>دیدن گزارش‌ها <span>←</span></button>
                </div>
              </div>
            </section>
          )}

          {tab === 'posts' && (
            <section className="admin-panel-card admin-list-panel">
              <div className="admin-toolbar-heading">
                <div><h2>فهرست نوشته‌ها</h2><span>{toPersianDigits(queue?.total ?? '—')} نوشته</span></div>
                <label className="admin-search"><span>⌕</span><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} placeholder="جست‌وجوی عنوان، متن یا کد" /></label>
              </div>
              <div className="admin-filter-row">
                <div className="admin-pills" role="group" aria-label="فیلتر وضعیت نوشته‌ها">
                  {STATUS_FILTERS.map((filter) => <button key={filter.value} type="button" className={statusFilter === filter.value ? 'active' : ''} onClick={() => { setStatusFilter(filter.value); setPage(1) }}>{filter.label}</button>)}
                </div>
                <select aria-label="فیلتر دسته‌بندی" value={categoryFilter} onChange={(event) => { setCategoryFilter(event.target.value); setPage(1) }}>
                  <option value="all">همهٔ دسته‌بندی‌ها</option>
                  {categories.map((category) => <option key={category.key} value={category.key}>{category.label}</option>)}
                </select>
              </div>
              {isLoading ? <div className="admin-empty-state">در حال بارگذاری نوشته‌ها…</div> : queue?.failures?.length ? (
                <div className="admin-post-list">
                  {queue.failures.map((failure) => (
                    <article className="admin-post-row" key={failure._id}>
                      <div className="admin-post-status"><span className={`admin-status-dot ${failure.status}`} /><span>{STATUS_LABELS[failure.status] || failure.status}</span></div>
                      <div className="admin-post-body">
                        <div className="admin-post-title-row"><h3>{failure.title}</h3><span>{categoryLabels[failure.category] || failure.category || 'بدون دسته'}</span></div>
                        <p dir="auto">{failure.story}</p>
                        <div className="admin-post-meta"><span>{failure.author?.isAnonymous ? 'ناشناس' : failure.author?.name || 'بدون نام'}</span><span>{formatDate(failure.createdAt)}</span><code dir="ltr">{failure.code}</code></div>
                      </div>
                      <div className="admin-post-actions">
                        {failure.status === 'pending' && <><button className="admin-action-approve" type="button" disabled={workingId === failure._id} onClick={() => changeFailureStatus(failure, 'approved')}>تأیید و انتشار</button><button className="admin-action-delete" type="button" disabled={workingId === failure._id} onClick={() => changeFailureStatus(failure, 'rejected')}>رد نوشته</button></>}
                        {failure.status === 'approved' && <button type="button" disabled={workingId === failure._id} onClick={() => changeFailureStatus(failure, 'archived')}>بایگانی</button>}
                        {(failure.status === 'archived' || failure.status === 'rejected') && <button type="button" disabled={workingId === failure._id} onClick={() => changeFailureStatus(failure, 'pending')}>بازگرداندن</button>}
                        <button type="button" disabled={workingId === failure._id} onClick={() => setEditingFailure({ ...failure })}>ویرایش</button>
                        <button className="admin-action-delete" type="button" disabled={workingId === failure._id} onClick={() => removeFailure(failure)}>حذف</button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : <div className="admin-empty-state"><b>چیزی در این فهرست نیست.</b><span>فیلترها را تغییر بده یا بعداً دوباره سر بزن.</span></div>}
              {queue?.totalPages > 1 && <Pagination page={page} totalPages={queue.totalPages} disabled={isLoading} onPage={setPage} />}
            </section>
          )}

          {tab === 'categories' && (
            <section className="admin-category-layout">
              <form className="admin-panel-card admin-category-create" onSubmit={addCategory}>
                <p className="admin-section-kicker">دستهٔ تازه</p>
                <h2>یک موضوع تازه اضافه کن</h2>
                <p>دسته‌بندی تازه بلافاصله در فرم ثبت نوشته و فیلترهای آرشیو نمایش داده می‌شود.</p>
                <label className="admin-form-field"><span>نام دسته‌بندی</span><input value={categoryName} onChange={(event) => setCategoryName(event.target.value)} minLength={2} maxLength={40} placeholder="مثلاً: مهاجرت" required /></label>
                <button className="admin-primary-button" type="submit" disabled={isAddingCategory}>{isAddingCategory ? 'در حال افزودن…' : 'افزودن دسته‌بندی'} <span>＋</span></button>
              </form>
              <div className="admin-panel-card admin-category-table">
                <div className="admin-toolbar-heading"><div><h2>دسته‌بندی‌های فعال</h2><span>{toPersianDigits(categories.length)} دسته</span></div></div>
                <div className="admin-category-list">
                  {categories.map((category) => (
                    <div className="admin-category-row" key={category.key}>
                      <span className="admin-category-symbol">⌗</span>
                      <div><strong>{category.label}</strong><small>{category.isSystem ? 'پیش‌فرض سایت' : 'دستهٔ افزوده‌شده'}</small></div>
                      <span className="admin-category-count">{toPersianDigits(category.failureCount ?? 0)} نوشته</span>
                      {category.isSystem ? <span className="admin-protected-label">پیش‌فرض</span> : <button type="button" disabled={workingId === category.key} onClick={() => removeCategory(category)}>حذف</button>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {tab === 'reports' && (
            <section className="admin-panel-card admin-list-panel">
              <div className="admin-toolbar-heading"><div><h2>گزارش‌های کاربران</h2><span>{toPersianDigits(reports?.total ?? '—')} گزارش</span></div></div>
              <div className="admin-filter-row"><div className="admin-pills" role="group" aria-label="فیلتر گزارش‌ها">
                {[['open', 'باز'], ['reviewed', 'رسیدگی‌شده'], ['dismissed', 'ردشده']].map(([value, label]) => <button key={value} type="button" className={reportFilter === value ? 'active' : ''} onClick={() => { setReportFilter(value); setPage(1) }}>{label}</button>)}
              </div></div>
              {isLoading ? <div className="admin-empty-state">در حال بارگذاری گزارش‌ها…</div> : reports?.reports?.length ? (
                <div className="admin-post-list">
                  {reports.reports.map((report) => (
                    <article className="admin-report-row" key={report._id}>
                      <div className="admin-report-flag">⚑</div>
                      <div className="admin-post-body"><div className="admin-post-title-row"><h3>{REPORT_LABELS[report.reason] || report.reason}</h3><span>{report.status === 'open' ? 'باز' : report.status === 'reviewed' ? 'رسیدگی‌شده' : 'ردشده'}</span></div>
                        {report.details && <p>{report.details}</p>}<div className="admin-post-meta"><span>کد نوشته: <code dir="ltr">{report.failureCode}</code></span><span>{formatDate(report.createdAt)}</span></div>
                      </div>
                      {report.status === 'open' && <div className="admin-post-actions"><button className="admin-action-approve" type="button" disabled={workingId === report._id} onClick={() => handleReport(report, 'reviewed')}>رسیدگی شد</button><button type="button" disabled={workingId === report._id} onClick={() => handleReport(report, 'dismissed')}>رد گزارش</button></div>}
                    </article>
                  ))}
                </div>
              ) : <div className="admin-empty-state"><b>گزارشی برای نمایش نیست.</b><span>در حال حاضر موردی در این بخش ثبت نشده است.</span></div>}
              {reports?.totalPages > 1 && <Pagination page={page} totalPages={reports.totalPages} disabled={isLoading} onPage={setPage} />}
            </section>
          )}
        </div>
      </main>

      {editingFailure && (
        <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditingFailure(null) }}>
          <form className="admin-edit-modal" onSubmit={saveFailure}>
            <div className="admin-modal-heading"><div><p className="admin-section-kicker">ویرایش محتوا</p><h2>ویرایش نوشته</h2></div><button type="button" onClick={() => setEditingFailure(null)} aria-label="بستن">×</button></div>
            <label className="admin-form-field"><span>عنوان</span><input value={editingFailure.title} minLength={3} maxLength={60} onChange={(event) => setEditingFailure({ ...editingFailure, title: event.target.value })} required /></label>
            <label className="admin-form-field"><span>متن نوشته</span><textarea value={editingFailure.story} rows={8} minLength={10} maxLength={5000} onChange={(event) => setEditingFailure({ ...editingFailure, story: event.target.value })} required /></label>
            <label className="admin-form-field"><span>دسته‌بندی</span><select value={editingFailure.category || 'other'} onChange={(event) => setEditingFailure({ ...editingFailure, category: event.target.value })}>{categories.map((category) => <option key={category.key} value={category.key}>{category.label}</option>)}</select></label>
            <div className="admin-modal-actions"><button type="button" onClick={() => setEditingFailure(null)}>انصراف</button><button className="admin-primary-button" type="submit" disabled={workingId === editingFailure._id}>ذخیرهٔ تغییرات</button></div>
          </form>
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, note, icon, tone, onClick }) {
  return <button type="button" className={`admin-stat-card ${tone}`} onClick={onClick}><span className="admin-stat-icon">{icon}</span><span className="admin-stat-label">{label}</span><strong>{value === null ? '—' : toPersianDigits(value)}</strong><small>{note}</small></button>
}

function Pagination({ page, totalPages, disabled, onPage }) {
  return <div className="admin-pagination"><button type="button" disabled={page <= 1 || disabled} onClick={() => onPage((current) => current - 1)}>قبلی</button><span>صفحهٔ {toPersianDigits(page)} از {toPersianDigits(totalPages)}</span><button type="button" disabled={page >= totalPages || disabled} onClick={() => onPage((current) => current + 1)}>بعدی</button></div>
}

export default AdminPage
