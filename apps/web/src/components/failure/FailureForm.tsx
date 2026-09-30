import { useState } from 'react';
import { api } from '@/lib/api';
import { CATEGORIES, CATEGORY_LABELS_FA } from '@failure-ir/shared';

interface FailureFormProps {
  onSuccess: (code: string) => void;
}

export function FailureForm({ onSuccess }: FailureFormProps) {
  const [title, setTitle] = useState('');
  const [story, setStory] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('other');
  const [tagsInput, setTagsInput] = useState('');
  const [year, setYear] = useState('');
  const [age, setAge] = useState('');
  const [unresolvedStatus, setUnresolvedStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setSubmitting(true);

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      const res = await api.submitFailure({
        title,
        story,
        isAnonymous,
        name: isAnonymous ? undefined : name,
        category,
        tags,
        year: year ? parseInt(year, 10) : undefined,
        age: age ? parseInt(age, 10) : undefined,
      });

      setSuccess(true);
      onSuccess(res.data.code);
    } catch (err: any) {
      if (err.message) {
        setErrors([err.message]);
      } else {
        setErrors(['خطا در ثبت. لطفاً دوباره تلاش کنید.']);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="paper-note p-8">
          <div className="flex justify-center mb-4">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#d4a574] to-[#8b6914] shadow-sm" />
          </div>
          <h2 className="text-lg text-ink-800 mb-2">یادداشت شما ثبت شد</h2>
          <p className="text-sm text-ink-500 mb-4">
            پس از بررسی، روی دیوار قرار می‌گیرد.
          </p>
          <p className="typewriter text-xs text-ink-400">
            کد شکست شما: {title.slice(0, 20)}...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="paper-note p-6">
        <div className="flex justify-center mb-4">
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#d4a574] to-[#8b6914] shadow-sm" />
        </div>

        <h1 className="text-lg text-ink-800 text-center mb-2">یادداشت بگذار</h1>
        <p className="text-xs text-ink-400 text-center mb-6">
          بعضی شکست‌ها نیازی به اسم ندارند.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs text-ink-500 mb-1">عنوان *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-quiet"
              placeholder="چه شکستی؟"
              maxLength={120}
              required
            />
          </div>

          {/* Story */}
          <div>
            <label className="block text-xs text-ink-500 mb-1">داستان *</label>
            <textarea
              value={story}
              onChange={(e) => setStory(e.target.value)}
              className="input-quiet h-32 resize-none"
              placeholder="بنویس..."
              maxLength={5000}
              required
            />
          </div>

          {/* Anonymity */}
          <div>
            <label className="block text-xs text-ink-500 mb-2">نام</label>
            <div className="flex items-center gap-4 mb-2">
              <label className="flex items-center gap-2 text-sm text-ink-700">
                <input
                  type="radio"
                  name="anonymous"
                  checked={isAnonymous}
                  onChange={() => setIsAnonymous(true)}
                  className="accent-ink-600"
                />
                ناشناس
              </label>
              <label className="flex items-center gap-2 text-sm text-ink-700">
                <input
                  type="radio"
                  name="anonymous"
                  checked={!isAnonymous}
                  onChange={() => setIsAnonymous(false)}
                  className="accent-ink-600"
                />
                نمایش نام
              </label>
            </div>
            {!isAnonymous && (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-quiet"
                placeholder="نام شما"
                maxLength={80}
              />
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs text-ink-500 mb-1">دسته‌بندی</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-quiet"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS_FA[cat]}
                </option>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs text-ink-500 mb-1">برچسب‌ها (با کاما جدا کنید)</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="input-quiet"
              placeholder="مثلاً: استعفا، اشتباه"
            />
          </div>

          {/* Year and Age */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-ink-500 mb-1">سال</label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="input-quiet"
                placeholder="۱۳۹۸"
                min="1900"
                max="2100"
              />
            </div>
            <div>
              <label className="block text-xs text-ink-500 mb-1">سن تقریبی</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="input-quiet"
                placeholder="۲۵"
                min="1"
                max="120"
              />
            </div>
          </div>

          {/* Unresolved status */}
          <div>
            <label className="block text-xs text-ink-500 mb-1">وضعیت</label>
            <select
              value={unresolvedStatus}
              onChange={(e) => setUnresolvedStatus(e.target.value)}
              className="input-quiet"
            >
              <option value="">انتخاب نکن</option>
              <option value="unresolved">هنوز حل نشده</option>
              <option value="over">تمام شده</option>
              <option value="unknown">هنوز نمی‌دانم</option>
            </select>
          </div>

          {/* Errors */}
          {errors.length > 0 && (
            <div className="p-3 bg-faded-red/10 border border-faded-red/30">
              {errors.map((err, i) => (
                <p key={i} className="text-xs text-faded-red">{err}</p>
              ))}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full disabled:opacity-50"
          >
            {submitting ? 'در حال ثبت...' : 'بگذار روی دیوار'}
          </button>
        </form>
      </div>
    </div>
  );
}
