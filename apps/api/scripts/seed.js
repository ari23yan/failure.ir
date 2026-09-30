import mongoose from 'mongoose';
import connectDB from '../src/config/db.js';
import env from '../src/config/env.js';
import Failure from '../src/models/Failure.js';
import AdminUser from '../src/models/AdminUser.js';
import { generateCode } from '../src/services/codeService.js';
import { generatePosition } from '../src/services/positionService.js';

const SEED_FAILURES = [
  {
    title: 'شش ماه زودتر استعفا دادم',
    story: 'از کارم استعفا دادم چون فکر می‌کردم بالاخره فهمیده‌ام می‌خواهم چه کار کنم. نفهمیدم.',
    author: { isAnonymous: true },
    category: 'work',
    tags: ['استعفا', 'اشتباه'],
    year: 2019,
  },
  {
    title: 'شرکت یازده ماه عمر کرد',
    story: 'چهار ماه صرف کردیم اسم انتخاب کنیم. سه ماه برای طراحی لوگو. چهار ماه برای ساخت محصول. هیچ‌کس نخواست.',
    author: { isAnonymous: false, name: 'کیان' },
    category: 'business',
    tags: ['استارت‌آپ', 'محصول'],
    year: 2021,
  },
  {
    title: 'ایمیل را هرگز نفرستادم',
    story: 'نوشتم. خواندم. ویرایش کردم. ذخیره کردم. سه سال بعد پاکش کردم.',
    author: { isAnonymous: true },
    category: 'decisions',
    tags: ['ایمیل', 'ترس'],
    year: 2018,
  },
  {
    title: 'سه بار اپلای کردم. سه بار رد شدم.',
    story: 'هر بار با امید بیشتری اپلای می‌کردم. هر بار با سکوت بیشتری جواب می‌گرفتم.',
    author: { isAnonymous: true },
    category: 'rejection',
    tags: ['اپلای', 'رد شدن'],
    year: 2020,
  },
  {
    title: 'فکر می‌کریم عروسی می‌ریم',
    story: 'دو سال با هم بودیم. یک روز گفت باید فکر جدی کنیم. من فکر می‌کردم منظورش این است. منظورش این نبود.',
    author: { isAnonymous: true },
    category: 'relationships',
    tags: ['عشق', 'سوءتفاهم'],
    year: 2017,
  },
  {
    title: 'پول را روی چیزی گذاشتم که نمی‌شناختم',
    story: 'سه ماه بعد فهمیدم اصلاً نمی‌فهمم چطور کار می‌کند. اما قبلاً خریده بودم.',
    author: { isAnonymous: false, name: 'آرش' },
    category: 'money',
    tags: ['سرمایه‌گذاری', 'اشتباه'],
    year: 2022,
  },
  {
    title: 'کتابی را شروع کردم که تمام نشد',
    story: 'سیصد صفحه نوشتم. بعد فهمیدم داستان جالب نیست. پوشه را بستم.',
    author: { isAnonymous: true },
    category: 'creativity',
    tags: ['نوشتن', 'کتاب'],
    year: 2016,
  },
  {
    title: 'به شهر دیگر نقل مکان کردم',
    story: 'فکر می‌کردم همه‌چیز عوض می‌شود. عوض نشد. فقط آدرس عوض شد.',
    author: { isAnonymous: true },
    category: 'migration',
    tags: ['مهاجرت', 'انتظار'],
    year: 2015,
  },
  {
    title: 'گروه موسیقی را ترک کردم',
    story: 'دو سال با هم بودیم. یک روز گفت ما دیگر خوب نیستیم. حق با او بود.',
    author: { isAnonymous: false, name: 'نگار' },
    category: 'art',
    tags: ['موسیقی', 'گروه'],
    year: 2014,
  },
  {
    title: 'پروژه را نیمه‌رها کردم',
    story: 'شش ماه کار کردم. بعد یک روز صبح بیدار شدم و دیگر نخواستم. نه دلیلی داشتم. فقط نمی‌خواستم.',
    author: { isAnonymous: true },
    category: 'ambition',
    tags: ['پروژه', 'انگیزه'],
    year: 2023,
  },
  {
    title: 'از دوستی که فکر می‌کردم می‌شناسم دور شدم',
    story: 'پنج سال با هم بودیم. یک روز فهمیدم دیگر نمی‌شناسمش. یا شاید هرگز نشناخته بودم.',
    author: { isAnonymous: true },
    category: 'friendship',
    tags: ['دوستی', 'فاصله'],
    year: 2019,
  },
  {
    title: 'در امتحان نهایی شکست خوردم',
    story: 'یک سال درس خواندم. یک روز امتحان بود. چهار ساعت نشستم. هیچ‌چیز یادم نبود.',
    author: { isAnonymous: true },
    category: 'education',
    tags: ['امتحان', 'تحصیل'],
    year: 2013,
  },
  {
    title: 'به خانواده‌ام نگفتم',
    story: 'سه سال بود که نگفتم. هر بار که می‌خواستم، جمله در گلویم گیر می‌کرد.',
    author: { isAnonymous: true },
    category: 'family',
    tags: ['خانواده', 'سکوت'],
    year: 2020,
  },
  {
    title: 'کسب‌وکارم را بستم',
    story: 'هفت ماه کار کردم. بعد یک روز صبح گفت کافی است. در را قفل کردم.',
    author: { isAnonymous: false, name: 'سام' },
    category: 'business',
    tags: ['کسب‌وکار', 'بستن'],
    year: 2021,
  },
  {
    title: 'به زبان دیگر شروع کردم',
    story: 'شش ماه یاد گرفتم. بعد فهمیدم برای چیزی که می‌خواهم به آن نیاز ندارم.',
    author: { isAnonymous: true },
    category: 'education',
    tags: ['زبان', 'زمان'],
    year: 2018,
  },
  {
    title: 'در مصاحبه گنگ شدم',
    story: 'هر چیزی که می‌دانستم از ذهنم پاک شد. فقط نگاهش کردم. بعد گفت می‌خواهیم خبر بدهیم.',
    author: { isAnonymous: true },
    category: 'work',
    tags: ['مصاحبه', 'استرس'],
    year: 2022,
  },
  {
    title: 'به فکر فرو‌رفت',
    story: 'یک سال بود که فقط فکر می‌کردم. نه کاری می‌کردم. نه تصمیمی می‌گرفتم. فقط فکر می‌کردم.',
    author: { isAnonymous: true },
    category: 'decisions',
    tags: ['تفکر', 'تعلل'],
    year: 2017,
  },
  {
    title: 'از چیزی که دوست داشتم دست کشیدم',
    story: 'فکر می‌کردم باید دست بکشم. حالا فکر می‌کنم نباید دست می‌کشیدم.',
    author: { isAnonymous: true },
    category: 'ambition',
    tags: ['دست‌کشیدن', 'پشیمانی'],
    year: 2016,
  },
  {
    title: 'در جای اشتباه زندگی کردم',
    story: 'پنج سال در شهری زندگی کردم که دوست نداشتم. فکر می‌کردم عادت می‌کنم. عادت نکردم.',
    author: { isAnonymous: false, name: 'مینا' },
    category: 'migration',
    tags: ['شهر', 'زندگی'],
    year: 2014,
  },
  {
    title: 'هیچ‌چیز نگفتم',
    story: 'یک روز چیزی گفت که باید جوابش را می‌دادم. نگفتم. حالا دیگر دیر است.',
    author: { isAnonymous: true },
    category: 'relationships',
    tags: ['سکوت', 'دیر'],
    year: 2015,
  },
];

async function seed() {
  await connectDB();

  console.log('[seed] Clearing existing data...');
  await Failure.deleteMany({});
  await AdminUser.deleteMany({});

  console.log('[seed] Creating admin user...');
  const passwordHash = await AdminUser.hashPassword('admin123');
  await AdminUser.create({
    username: env.ADMIN_USERNAME,
    passwordHash,
  });

  console.log('[seed] Creating failures...');
  for (const data of SEED_FAILURES) {
    const code = await generateCode();
    const position = generatePosition(code);

    await Failure.create({
      ...data,
      code,
      position,
      status: 'approved',
      approvedAt: new Date(),
    });
  }

  console.log(`[seed] Created ${SEED_FAILURES.length} failures`);
  console.log('[seed] Done. Admin credentials: admin / admin123');

  await mongoose.connection.close();
}

seed().catch((err) => {
  console.error('[seed] Error:', err);
  process.exit(1);
});
