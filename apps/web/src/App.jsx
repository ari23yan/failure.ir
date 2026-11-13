import { useEffect, useRef, useState } from 'react'
import AboutPage from './AboutPage.jsx'
import Brand from './Brand.jsx'

const curatedFailures = [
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

const sampleFailures = [
  { title: 'برای مصاحبه آماده نبودم', story: 'همهٔ جواب‌ها را از قبل حفظ کرده بودم. وقتی پرسیدند خودت چه فکر می‌کنی، چیزی یادم نیامد.', category: 'کار', date: '۱۴۰۱' },
  { title: 'یک سال دیگر هم ماندم', story: 'هر ماه می‌گفتم ماه بعد تصمیم می‌گیرم. وقتی رفتم، دیگر چیزی از آن سال برایم نمانده بود.', category: 'تصمیم‌ها', date: '۱۳۹۹' },
  { title: 'به دوستم جواب ندادم', story: 'پیامش را دیدم و گفتم بعداً جواب می‌دهم. بعداً آن‌قدر طول کشید که دیگر نمی‌دانستم چه بنویسم.', category: 'دوستی', date: '۱۴۰۰' },
  { title: 'پس‌اندازم را خرج کردم', story: 'پولی را که برای روز مبادا کنار گذاشته بودم، خرج چیزی کردم که حتی یک ماه هم دنبالش نکردم.', category: 'پول', date: '۱۴۰۲' },
  { title: 'درخواست مرخصی ندادم', story: 'می‌ترسیدم فکر کنند به کارم اهمیت نمی‌دهم. آن روزی که لازم داشتم، پشت میزم ماندم و چیزی از کارم پیش نرفت.', category: 'کار', date: '۱۴۰۱' },
  { title: 'مغازه را زود باز کردم', story: 'فکر می‌کردم اگر در را بالا بزنم، مشتری‌ها خودشان پیدایشان می‌شود. بیشتر روزها فقط صدای ساعت را می‌شنیدم.', category: 'کسب‌وکار', date: '۱۳۹۸' },
  { title: 'برای عذرخواهی دیر شد', story: 'می‌دانستم اشتباه کردم. هر روز جملهٔ عذرخواهی را در ذهنم بهتر می‌کردم تا دیگر فرصتی برای گفتنش نماند.', category: 'رابطه', date: '۱۳۹۷' },
  { title: 'کلاس را نیمه‌کاره رها کردم', story: 'ثبت‌نام کردم چون دوست داشتم شبیه آدمی باشم که آن کار را بلد است. تمرین‌ها را هیچ‌وقت شروع نکردم.', category: 'تحصیل', date: '۱۴۰۳' },
  { title: 'برای خانه دیر اقدام کردم', story: 'فکر می‌کردم هنوز وقت هست. وقتی بالاخره زنگ زدم، خانه‌ای که هر روز از جلویش رد می‌شدم اجاره رفته بود.', category: 'تصمیم‌ها', date: '۱۴۰۰' },
  { title: 'غذای مهمانی سوخت', story: 'همه گفتند اشکالی ندارد و سفارش دادند. من تا آخر شب به قابلمهٔ سیاه‌شده نگاه می‌کردم.', category: 'روزمره', date: '۱۴۰۲' },
  { title: 'استعفایم را پس گرفتم', story: 'نامه را فرستادم و همان روز از ترس پیام دادم که منظورم جدی نبود. چند ماه دیگر ماندم و هر روز پشیمان شدم.', category: 'کار', date: '۱۳۹۹' },
  { title: 'قولی دادم که نمی‌توانستم نگه دارم', story: 'برای اینکه کسی را ناامید نکنم گفتم حتماً می‌رسم. آخرش هم دیر کردم و هم مجبور شدم توضیح بدهم.', category: 'خانواده', date: '۱۴۰۱' },
  { title: 'درخواست بورسیه را نفرستادم', story: 'فرم را کامل کردم، اما مدام دنبال مدرک دیگری می‌گشتم که درخواست کامل‌تر شود. مهلت تمام شد.', category: 'تحصیل', date: '۱۳۹۸' },
  { title: 'دوچرخه را همان‌جا جا گذاشتم', story: 'قفل را نبسته بودم. برگشتم و فقط زنجیری دیدم که به میله وصل بود؛ دوچرخه دیگر نبود.', category: 'روزمره', date: '۱۴۰۰' },
  { title: 'همکاری‌مان را زود شروع کردیم', story: 'دوستی‌مان را با یک قرارداد نصفه‌نیمه قاطی کردیم. وقتی کار تمام شد، دیگر نه پروژه‌ای مانده بود نه دوستی قبلی.', category: 'کسب‌وکار', date: '۱۳۹۷' },
  { title: 'برای مهاجرت عجله کردم', story: 'فکر می‌کردم با عوض‌کردن شهر همه‌چیز از نو شروع می‌شود. فقط آدرس عوض شد و دلتنگی هم با من آمد.', category: 'مهاجرت', date: '۱۴۰۲' },
  { title: 'در جلسه حرفی نزدم', story: 'ایده‌ام را روی کاغذ نوشته بودم. منتظر ماندم کسی دیگر اول بگوید؛ جلسه تمام شد و موضوع عوض شد.', category: 'کار', date: '۱۴۰۱' },
  { title: 'چمدان را نبستم', story: 'می‌دانستم صبح زود حرکت داریم. تا شب دنبال کارهای دیگر رفتم و قطار را از دست دادم.', category: 'روزمره', date: '۱۳۹۶' },
  { title: 'پیام آخر را پاک کردم', story: 'نوشتم که دلم تنگ شده. چند دقیقه به صفحه نگاه کردم و پیش از فرستادن، همه‌چیز را پاک کردم.', category: 'رابطه', date: '۱۴۰۰' },
  { title: 'پروژه را به‌موقع تحویل ندادم', story: 'هر بار فکر می‌کردم یک شب دیگر کافی است. شب آخر فایل باز نشد و چیزی برای فرستادن نداشتم.', category: 'کار', date: '۱۴۰۳' },
  { title: 'کتابخانه را ترک کردم', story: 'کتاب‌ها را پس دادم چون از جریمه خسته شده بودم. فصل آخر را هنوز نخوانده بودم.', category: 'تحصیل', date: '۱۳۹۵' },
  { title: 'با خانواده تماس نگرفتم', story: 'تماس را عقب انداختم تا حال بهتری داشته باشم. وقتی زنگ زدم، همهٔ حرف‌های ساده‌ای که می‌خواستم بپرسم عوض شده بود.', category: 'خانواده', date: '۱۳۹۹' },
  { title: 'کارم را برای بعد گذاشتم', story: 'فهرست کارهایم را مرتب کردم، رنگی کردم و دوباره نوشتم. تنها چیزی که مرتب نشد، خود کارها بود.', category: 'تصمیم‌ها', date: '۱۴۰۲' },
  { title: 'برای نمایشگاه آماده نشدم', story: 'اثرهایم را انتخاب کرده بودم، اما هیچ‌وقت برای ثبت‌نام اقدام نکردم. تاریخ نمایشگاه را از ویترین دیدم.', category: 'هنر', date: '۱۴۰۱' },
  { title: 'رمز فایل را یادم رفت', story: 'نسخهٔ نهایی را ذخیره کردم و مطمئن بودم رمز را به خاطر می‌سپارم. حالا هم فایل هست و هم من، پشت یک صفحهٔ قفل‌شده.', category: 'فناوری', date: '۱۴۰۰' },
  { title: 'به پزشک زنگ نزدم', story: 'گفتم اگر بهتر نشدم وقت می‌گیرم. بهتر نشدم، اما باز هم هفتهٔ بعد را انتخاب کردم.', category: 'سلامت', date: '۱۴۰۲' },
  { title: 'پیشنهاد را نخوانده رد کردم', story: 'فکر کردم می‌دانم قرار است چه بگویند. جواب نه دادم و بعد فهمیدم حتی سؤال را درست نشنیده بودم.', category: 'رد شدن', date: '۱۳۹۸' },
  { title: 'دوربین را با خودم نبردم', story: 'گفتم لحظه را با چشم‌هایم به خاطر می‌سپارم. حالا جز همان چند ثانیه، چیزی از آن سفر در عکس‌ها نیست.', category: 'تصمیم‌ها', date: '۱۳۹۷' },
  { title: 'گیاه را فراموش کردم', story: 'هر بار که از کنارش می‌گذشتم می‌گفتم بعد از این کار آبش می‌دهم. برگ آخرش را صبح یکشنبه دیدم.', category: 'روزمره', date: '۱۴۰۳' },
  { title: 'پول قرض را پس ندادم', story: 'قرار بود آخر ماه برگردانم. بعد از چند ماه، دیگر حرفی از پول نزدیم و سلام‌وعلیکمان هم کم شد.', category: 'پول', date: '۱۳۹۶' },
  { title: 'نامم را در فهرست ننوشتم', story: 'فرصت داوطلب‌شدن بود و من کار را بلد بودم. منتظر ماندم کسی دعوتم کند.', category: 'هویت', date: '۱۴۰۱' },
  { title: 'جشن را زود ترک کردم', story: 'فکر کردم کسی متوجه نمی‌شود. دوستم بعداً گفت تمام شب منتظر بود یک بار دیگر برگردم.', category: 'دوستی', date: '۱۳۹۸' },
  { title: 'دست‌نوشته را پاره کردم', story: 'از یک جمله خوشم نیامد و فکر کردم همه‌اش خراب است. بعد از پاره‌کردنش فهمیدم بقیه‌اش را دوست داشتم.', category: 'خلاقیت', date: '۱۳۹۹' },
  { title: 'در مسابقه ثبت‌نام نکردم', story: 'به خودم گفتم هنوز آماده نیستم. نتیجه‌ها که آمد، اسم کسی را دیدم که از من کمتر تمرین کرده بود.', category: 'هنر', date: '۱۴۰۰' },
  { title: 'دوست قدیمی را نشناختم', story: 'در خیابان از کنارم رد شد و من سرم را برنگرداندم. بعد فهمیدم منتظر بوده صدایش کنم.', category: 'دوستی', date: '۱۳۹۵' },
  { title: 'حرفم را پس گرفتم', story: 'گفتم ناراحت نشده‌ام تا بحث تمام شود. بحث تمام شد، اما ناراحتی ماند.', category: 'خانواده', date: '۱۴۰۲' },
  { title: 'سفر را یک روز عقب انداختم', story: 'فکر کردم هوا بهتر می‌شود. روز بعد همان باران بود و فرصتی که برای دیدن شهر داشتم از دست رفت.', category: 'مهاجرت', date: '۱۳۹۷' },
  { title: 'نقشه را اشتباه خواندم', story: 'از همه مطمئن‌تر مسیر را نشان دادم. نیم ساعت بعد کنار جاده ایستاده بودیم و تابلوها را دوباره می‌خواندیم.', category: 'روزمره', date: '۱۴۰۱' },
  { title: 'برای خودم وقت نگذاشتم', story: 'همهٔ کارها را انجام دادم و همه را راضی نگه داشتم. آخر هفته که رسید، دیگر نمی‌دانستم خودم چه می‌خواستم.', category: 'سلامت', date: '۱۴۰۳' },
  { title: 'سؤال را نپرسیدم', story: 'پاسخ را نمی‌دانستم و می‌ترسیدم تنها کسی باشم که نمی‌فهمد. بعداً فهمیدم چند نفر دیگر هم همان سؤال را داشتند.', category: 'تحصیل', date: '۱۳۹۶' },
]

const sampleTones = ['paper-cream', 'paper-blue', 'paper-pink', 'paper-green', 'paper-yellow']
const sampleFailuresWithPositions = sampleFailures.map((failure, index) => ({
  ...failure,
  code: `شکست-${String(391 + index).padStart(6, '0').replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])}`,
  author: 'نمونهٔ آزمایشی',
  tone: sampleTones[index % sampleTones.length],
  rotation: `${((index % 5) - 2) * 0.6}deg`,
}))

const failuresToPlace = [...curatedFailures, ...sampleFailuresWithPositions]
const positions = []
let positionSeed = 0x5eed
const randomPositionValue = () => {
  positionSeed = (positionSeed * 1664525 + 1013904223) >>> 0
  return positionSeed / 4294967296
}
const randomNormalValue = () => {
  const first = Math.max(randomPositionValue(), Number.EPSILON)
  return Math.sqrt(-2 * Math.log(first)) * Math.cos(2 * Math.PI * randomPositionValue())
}
const layoutClusters = [
  { weight: 0.15, x: -220, y: -40, spreadX: 250, spreadY: 175 },
  { weight: 0.16, x: 420, y: 390, spreadX: 330, spreadY: 230 },
  { weight: 0.16, x: 1120, y: 1080, spreadX: 320, spreadY: 270 },
  { weight: 0.14, x: 2250, y: 300, spreadX: 330, spreadY: 215 },
  { weight: 0.14, x: 2650, y: 900, spreadX: 270, spreadY: 270 },
  { weight: 0.13, x: 1200, y: 1660, spreadX: 340, spreadY: 230 },
  { weight: 0.12, x: 2350, y: 1620, spreadX: 310, spreadY: 240 },
]

for (let index = 0; index < failuresToPlace.length; index += 1) {
  let position
  let attempts = 0
  let clusterRoll
  do {
    clusterRoll = randomPositionValue()
    if (randomPositionValue() < 0.12) {
      position = {
        x: -450 + randomPositionValue() * 3950,
        y: -100 + randomPositionValue() * 1800,
      }
    } else {
      const cluster = layoutClusters.find((item, clusterIndex) => (
        clusterRoll < layoutClusters.slice(0, clusterIndex + 1).reduce((total, current) => total + current.weight, 0)
      )) ?? layoutClusters[layoutClusters.length - 1]
      position = {
        x: cluster.x + randomNormalValue() * cluster.spreadX,
        y: cluster.y + randomNormalValue() * cluster.spreadY,
      }
    }
    position.x = Math.min(3500, Math.max(-450, position.x))
    position.y = Math.min(1700, Math.max(-100, position.y))
    attempts += 1
  } while (
    attempts < 1000 &&
    positions.some((placed) => Math.abs(placed.x - position.x) < 48 && Math.abs(placed.y - position.y) < 48)
  )
  positions.push(position)
}

const failures = failuresToPlace.map((failure, index) => ({ ...failure, position: positions[index] }))

const failureThreads = (() => {
  const connected = new Set([0])
  const edges = []

  while (connected.size < failures.length) {
    let shortestEdge = null
    let shortestDistance = Infinity

    for (const from of connected) {
      for (let to = 0; to < failures.length; to += 1) {
        if (connected.has(to)) continue
        const fromPosition = failures[from].position
        const toPosition = failures[to].position
        const deltaX = fromPosition.x - toPosition.x
        const deltaY = fromPosition.y - toPosition.y
        const distance = deltaX * deltaX + deltaY * deltaY
        if (distance < shortestDistance) {
          shortestDistance = distance
          shortestEdge = { from, to }
        }
      }
    }

    if (!shortestEdge) break
    connected.add(shortestEdge.to)
    edges.push(shortestEdge)
  }

  return edges.map(({ from, to }, index) => {
    const fromPosition = failures[from].position
    const toPosition = failures[to].position
    const startX = fromPosition.x + 781
    const startY = fromPosition.y + 550
    const endX = toPosition.x + 781
    const endY = toPosition.y + 550
    const deltaX = endX - startX
    const deltaY = endY - startY
    const length = Math.max(1, Math.hypot(deltaX, deltaY))
    const curve = ((index % 5) - 2) * 18
    const controlX = (startX + endX) / 2 - (deltaY / length) * curve
    const controlY = (startY + endY) / 2 + (deltaX / length) * curve

    return {
      id: `${from}-${to}`,
      path: `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`,
    }
  })
})()

const categories = ['همه', ...new Set(failures.map((failure) => failure.category))]
const WORLD_CENTER = { x: 2200, y: 1300 }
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
  const paperTones = [
    'bg-[#f0f0f0]',
    'bg-[#dedede]',
    'bg-[#f8f8f8]',
    'bg-[#d2d2d2]',
    'bg-[#e9e9e9]',
  ]

  return (
    <button
      type="button"
      className="group absolute z-[2] flex translate-x-[-100%] -translate-y-1/2 cursor-pointer items-center gap-3 border-0 bg-transparent p-0 text-right text-[#111] transition duration-200 hover:z-10 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[7px] focus-visible:outline-white max-[700px]:gap-[9px]"
      style={{
        left: `${failure.position.x + 800}px`,
        top: `${failure.position.y + 550}px`,
        '--note-rotation': failure.rotation,
      }}
      onClick={() => onOpen(failure)}
      aria-label={`باز کردن یادداشت ${number}: ${failure.title}`}
    >
      <span className="relative grid h-[38px] w-[38px] flex-none place-items-center rounded-full border border-[#f5f5f5] bg-[#f5f5f5] font-sans text-[10px] font-bold leading-[1.1] text-[#111] shadow-[0_0_0_5px_rgba(255,255,255,0.11),0_5px_14px_rgba(0,0,0,0.48)] transition-[transform,box-shadow] duration-[180ms] after:absolute after:inset-[5px] after:rounded-full after:border after:border-[rgba(0,0,0,0.28)] after:content-[''] group-hover:scale-[1.12] group-hover:shadow-[0_0_0_7px_rgba(255,255,255,0.16),0_7px_18px_rgba(0,0,0,0.52)] max-[700px]:h-[33px] max-[700px]:w-[33px] max-[700px]:text-[8px]" aria-hidden="true">
        <span>{number}</span>
      </span>
      <span className={`flex min-h-[80px] min-w-[190px] max-w-[218px] flex-col justify-center gap-[7px] border border-[rgba(255,255,255,0.78)] px-[13px] py-[10px] shadow-[0_10px_26px_rgba(0,0,0,0.42),0_1px_2px_rgba(0,0,0,0.25)] transition-[border-color,box-shadow,transform] duration-[180ms] group-hover:-translate-y-[3px] group-hover:border-white group-hover:shadow-[0_16px_30px_rgba(0,0,0,0.52)] max-[700px]:min-h-[72px] max-[700px]:min-w-[174px] max-[700px]:max-w-[184px] max-[700px]:gap-[5px] max-[700px]:px-[10px] max-[700px]:py-[8px] ${paperTones[index % paperTones.length]}`}>
        <span className="font-sans text-[8px] tracking-[0.02em] text-[#666] max-[700px]:text-[7px]">{failure.code}</span>
        <strong className="text-[13px] font-bold leading-[1.55] max-[700px]:text-[11px]">{failure.title}</strong>
        <span className="flex items-center gap-[6px] text-[9px] leading-[1.35] text-[#666] max-[700px]:text-[7px]"><span>{failure.category}</span><i className="h-[3px] w-[3px] rounded-full bg-[#777]" /> <span>{failure.date}</span></span>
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
    <div dir="rtl" className="flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-[#141414] font-sans text-[#f1f1f1] [font-synthesis:none] [-moz-osx-font-smoothing:grayscale] [-webkit-font-smoothing:antialiased] [text-rendering:optimizeLegibility] selection:bg-white selection:text-[#e3e3e3] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:scroll-auto motion-reduce:[&_*]:transition-none">
      <header className="relative z-20 flex min-h-[76px] shrink-0 items-center justify-between gap-3 border-b border-[#353535] bg-[linear-gradient(180deg,#222_0%,#1a1a1a_100%)] px-[clamp(18px,4.5vw,68px)] text-white max-[700px]:min-h-[68px] max-[700px]:px-[15px] max-[390px]:gap-[2px] max-[390px]:px-[11px]">
        <Brand href="#wall" label="صفحهٔ اصلی شکست" />
        <nav id="site-navigation" className={`absolute left-1/2 flex -translate-x-1/2 items-center gap-[clamp(14px,2vw,30px)] max-[850px]:absolute max-[850px]:left-[15px] max-[850px]:right-[15px] max-[850px]:top-[calc(100%_+_8px)] max-[850px]:z-30 max-[850px]:hidden max-[850px]:translate-x-0 max-[850px]:flex-col max-[850px]:items-stretch max-[850px]:gap-0 max-[850px]:border max-[850px]:border-[#414141] max-[850px]:bg-[#1b1b1b] max-[850px]:p-[7px_12px] max-[850px]:shadow-[0_12px_28px_rgba(0,0,0,0.42)] ${mobileMenuOpen ? 'max-[850px]:!flex' : ''}`} aria-label="منوی اصلی">
          <a className="relative cursor-pointer whitespace-nowrap py-[10px] text-xs text-[#a0a0a0] no-underline transition-colors duration-[150ms] hover:text-[#f1f1f1] focus-visible:text-[#f1f1f1] after:absolute after:bottom-[2px] after:left-0 after:right-0 after:hidden after:h-px after:bg-[#dedede] after:content-[''] aria-[current=page]:text-[#f1f1f1] aria-[current=page]:after:block max-[850px]:w-full max-[850px]:px-[5px] max-[850px]:py-[11px] max-[850px]:text-right max-[850px]:aria-[current=page]:after:bottom-[5px] max-[850px]:aria-[current=page]:after:left-auto max-[850px]:aria-[current=page]:after:right-[5px] max-[850px]:aria-[current=page]:after:w-5" href="#wall" aria-current="page" onClick={() => setMobileMenuOpen(false)}>دیوار</a>
          <a className="relative cursor-pointer whitespace-nowrap py-[10px] text-xs text-[#a0a0a0] no-underline transition-colors duration-[150ms] hover:text-[#f1f1f1] focus-visible:text-[#f1f1f1] max-[850px]:w-full max-[850px]:px-[5px] max-[850px]:py-[11px] max-[850px]:text-right" href="/submit" onClick={() => setMobileMenuOpen(false)}>ثبت شکست</a>
          <button type="button" className="relative cursor-pointer whitespace-nowrap border-0 bg-transparent py-[10px] text-xs text-[#a0a0a0] transition-colors duration-[150ms] hover:text-[#f1f1f1] focus-visible:text-[#f1f1f1] max-[850px]:w-full max-[850px]:px-[5px] max-[850px]:py-[11px] max-[850px]:text-right" onClick={focusSearch}>جست‌وجو</button>
          <a className="relative cursor-pointer whitespace-nowrap py-[10px] text-xs text-[#a0a0a0] no-underline transition-colors duration-[150ms] hover:text-[#f1f1f1] focus-visible:text-[#f1f1f1] max-[850px]:w-full max-[850px]:px-[5px] max-[850px]:py-[11px] max-[850px]:text-right" href="/about" onClick={() => setMobileMenuOpen(false)}>درباره</a>
        </nav>
        <button
          type="button"
          className="hidden min-h-[38px] items-center gap-[7px] rounded-[3px] border border-[#454545] bg-[#202020] px-[10px] text-[10px] text-[#dedede] max-[850px]:inline-flex max-[390px]:min-h-[35px] max-[390px]:gap-[5px] max-[390px]:px-[7px]"
          aria-expanded={mobileMenuOpen}
          aria-controls="site-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span className="flex flex-col gap-[3px]" aria-hidden="true"><i className="block h-px w-[13px] bg-current" /><i className="block h-px w-[13px] bg-current" /><i className="block h-px w-[13px] bg-current" /></span>
          منو
        </button>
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
      </header>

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
                {categories.map((item) => <option key={item} value={item}>{item === 'همه' ? 'همهٔ شکست‌ها' : item}</option>)}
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
                <svg className="pointer-events-none absolute left-0 top-0 z-0 overflow-visible" width="4400" height="2600" viewBox="0 0 4400 2600" aria-hidden="true">
                  {failureThreads.map((thread) => (
                    <path
                      key={thread.id}
                      className="fill-none stroke-[#858585] stroke-[1.5] opacity-60 [stroke-linecap:round] [vector-effect:non-scaling-stroke]"
                      d={thread.path}
                    />
                  ))}
                </svg>
                {visibleFailures.map((failure) => <Note key={failure.code} failure={failure} index={failures.indexOf(failure)} onOpen={setActiveFailure} />)}
              </div>
            </div>
            {visibleFailures.length === 0 && (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-[11px] px-8 text-center text-[13px] text-[#c2c2c2]">
                <p>چیزی با این عبارت روی نقشه پیدا نشد.</p>
                <button type="button" className="pointer-events-auto rounded-[3px] border border-[#e8e8e8] bg-[#e8e8e8] px-[14px] py-2 text-[10px] text-[#111] hover:bg-[#333] hover:text-white" onClick={() => { setQuery(''); setCategory('همه') }}>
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

      <FailureDialog failure={activeFailure} onClose={() => setActiveFailure(null)} />
    </div>
  )
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  return path === '/about' ? <AboutPage /> : <WallPage />
}

export default App
