export function getApiErrorMessage(error, fallback) {
  const response = error?.response;
  const data = response?.data;

  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return data.errors.join('، ');
  }

  const knownMessages = {
    'Invalid credentials': 'نام کاربری یا گذرواژه درست نیست.',
    'Authentication required': 'برای ادامه، دوباره وارد پنل شوید.',
    'Invalid or expired token': 'نشست مدیریتی منقضی شده است. دوباره وارد شوید.',
    'Too many requests, please try again later': 'تعداد درخواست‌ها زیاد است؛ کمی بعد دوباره تلاش کنید.',
    'Too many submissions, please try again later': 'تعداد ثبت‌ها زیاد است؛ یک ساعت دیگر دوباره تلاش کنید.',
    'Internal server error': 'ارتباط با سرور با خطا روبه‌رو شد. دوباره تلاش کنید.',
  };

  if (typeof data?.error === 'string') {
    return knownMessages[data.error] ?? fallback;
  }

  if (error?.code === 'ERR_NETWORK') {
    return 'ارتباط با سرور برقرار نشد. اتصال API را بررسی کنید و دوباره تلاش کنید.';
  }

  return fallback;
}
