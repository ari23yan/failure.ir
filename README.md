# failure.ir

یک آرشیو تعاملی از روایت‌های شکست؛ ساختار پروژه به‌صورت npm workspace نگهداری می‌شود.

## ساختار

- `apps/web` — رابط کاربری React و Vite
- `apps/api` — API مبتنی بر Express و اتصال MongoDB
- `packages/shared` — ثابت‌ها و اعتبارسنجی مشترک
- `Documents/failure.md` — شرح محصول و مشخصات پروژه

## اجرا

وابستگی‌ها را فقط از ریشه پروژه نصب کنید:

```sh
npm install
npm run dev
```

برای تنظیم API محلی، فایل `apps/api/.env.example` را به `apps/api/.env` کپی کنید. اگر فرانت‌اند باید به API وصل شود، مقدار `VITE_API_URL` را در `apps/web/.env` برابر آدرس API قرار دهید؛ مثلاً `http://localhost:3001`.

فرمان‌های جداگانه:

```sh
npm run dev:web
npm run dev:api
npm run build
npm run seed
```
