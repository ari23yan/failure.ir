import { useState } from 'react';
import type { Failure } from '@/lib/api';
import { api } from '@/lib/api';

interface FailureDetailProps {
  failure: Failure;
  onBack: () => void;
  onNearbyClick: (code: string) => void;
}

export function FailureDetail({ failure, onBack, onNearbyClick }: FailureDetailProps) {
  const [reactions, setReactions] = useState(failure.reactions);
  const [nearby, setNearby] = useState<Failure[]>([]);
  const [showNearby, setShowNearby] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSent, setReportSent] = useState(false);

  const handleReaction = async (type: 'same' | 'unexpected' | 'thankYou') => {
    try {
      const res = await api.addReaction(failure.code, type);
      setReactions(res.data);
    } catch (err) {
      console.error('Failed to add reaction:', err);
    }
  };

  const handleShowNearby = async () => {
    if (!showNearby) {
      try {
        const res = await api.getNearbyFailures(failure.code);
        setNearby(res.data);
      } catch (err) {
        console.error('Failed to fetch nearby:', err);
      }
    }
    setShowNearby(!showNearby);
  };

  const handleReport = async () => {
    try {
      await api.reportFailure(failure.code, reportReason, reportDetails || undefined);
      setReportSent(true);
      setReportOpen(false);
    } catch (err) {
      console.error('Failed to report:', err);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      work: 'کار',
      business: 'کسب‌وکار',
      education: 'تحصیل',
      relationships: 'رابطه',
      friendship: 'دوستی',
      family: 'خانواده',
      money: 'پول',
      creativity: 'خلاقیت',
      art: 'هنر',
      technology: 'فناوری',
      health: 'سلامت',
      migration: 'مهاجرت',
      identity: 'هویت',
      ambition: 'جاه‌طلبی',
      decisions: 'تصمیم',
      rejection: 'رد شدن',
      other: 'دیگر',
    };
    return labels[category] || category;
  };

  return (
    <div className="min-h-screen bg-paper-50 paper-texture">
      {/* Header */}
      <header className="border-b border-paper-200 bg-paper-50/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={onBack} className="text-sm text-ink-500 hover:text-ink-700 transition-colors">
            ← بازگشت به دیوار
          </button>
          <span className="typewriter text-xs text-ink-400">{failure.code}</span>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Note card */}
        <article className="paper-note p-6 mb-6">
          {/* Pin decoration */}
          <div className="flex justify-center mb-4">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#d4a574] to-[#8b6914] shadow-sm" />
          </div>

          {/* Title */}
          <h1 className="text-xl font-medium text-ink-800 text-center mb-4 leading-relaxed">
            {failure.title}
          </h1>

          {/* Story */}
          <div className="text-ink-700 leading-loose text-sm whitespace-pre-wrap mb-6">
            {failure.story}
          </div>

          {/* Metadata */}
          <div className="border-t border-paper-200 pt-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-ink-400">
              <span>{failure.author.isAnonymous ? 'ناشناس' : failure.author.name}</span>
              <span>{formatDate(failure.createdAt)}</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="archive-label">{getCategoryLabel(failure.category)}</span>
              {failure.year && <span className="archive-label">{failure.year}</span>}
              {failure.tags.map((tag) => (
                <span key={tag} className="archive-label">#{tag}</span>
              ))}
            </div>

            {failure.unresolvedStatus && (
              <div className="text-xs text-ink-400 mt-2">
                {failure.unresolvedStatus === 'unresolved' && 'هنوز حل نشده'}
                {failure.unresolvedStatus === 'over' && 'تمام شده'}
                {failure.unresolvedStatus === 'unknown' && 'هنوز نمی‌دانم'}
              </div>
            )}
          </div>
        </article>

        {/* Reactions */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <button
            onClick={() => handleReaction('same')}
            className="flex items-center gap-1.5 text-xs text-ink-500 hover:text-ink-700 transition-colors"
          >
            <span>همین حس را داشتم</span>
            <span className="typewriter text-paper-400">{reactions.same}</span>
          </button>
          <button
            onClick={() => handleReaction('unexpected')}
            className="flex items-center gap-1.5 text-xs text-ink-500 hover:text-ink-700 transition-colors"
          >
            <span>این را انتظار نداشتم</span>
            <span className="typewriter text-paper-400">{reactions.unexpected}</span>
          </button>
          <button
            onClick={() => handleReaction('thankYou')}
            className="flex items-center gap-1.5 text-xs text-ink-500 hover:text-ink-700 transition-colors"
          >
            <span>ممنون که نوشتی</span>
            <span className="typewriter text-paper-400">{reactions.thankYou}</span>
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <button onClick={handleShowNearby} className="btn-quiet text-xs">
            {showNearby ? 'پنهان کردن اطراف' : 'نگاه کن اطراف'}
          </button>
          <button onClick={() => setReportOpen(true)} className="btn-quiet text-xs">
            گزارش
          </button>
        </div>

        {/* Nearby failures */}
        {showNearby && nearby.length > 0 && (
          <div className="border-t border-paper-200 pt-6">
            <h3 className="text-sm text-ink-500 mb-4">اطراف این یادداشت</h3>
            <div className="space-y-2">
              {nearby.map((n) => (
                <button
                  key={n.code}
                  onClick={() => onNearbyClick(n.code)}
                  className="w-full text-right p-3 bg-paper-100 border border-paper-200 hover:bg-paper-200 transition-colors"
                >
                  <div className="typewriter text-xs text-ink-400 mb-1">{n.code}</div>
                  <div className="text-sm text-ink-700">{n.title}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Report modal */}
        {reportOpen && (
          <div className="fixed inset-0 bg-ink-900/20 flex items-center justify-center z-50 p-4">
            <div className="bg-paper-50 border border-paper-300 p-6 w-full max-w-md">
              <h3 className="text-sm font-medium text-ink-800 mb-4">گزارش این شکست</h3>

              {reportSent ? (
                <div className="text-center py-4">
                  <p className="text-sm text-ink-600 mb-4">گزارش شما ثبت شد.</p>
                  <button onClick={() => setReportOpen(false)} className="btn-quiet text-xs">
                    بستن
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-2 mb-4">
                    {[
                      { value: 'spam', label: 'هرزه‌گری' },
                      { value: 'harassment', label: 'آزار' },
                      { value: 'personal_info', label: 'اطلاعات شخصی' },
                      { value: 'illegal_content', label: 'محتوای غیرقانونی' },
                      { value: 'hate_speech', label: 'نفرت‌پراکنی' },
                      { value: 'sexual_content', label: 'محتوای جنسی' },
                      { value: 'other', label: 'دیگر' },
                    ].map((reason) => (
                      <label key={reason.value} className="flex items-center gap-2 text-sm text-ink-700">
                        <input
                          type="radio"
                          name="reason"
                          value={reason.value}
                          checked={reportReason === reason.value}
                          onChange={(e) => setReportReason(e.target.value)}
                          className="accent-ink-600"
                        />
                        {reason.label}
                      </label>
                    ))}
                  </div>

                  <textarea
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    placeholder="توضیحات (اختیاری)"
                    className="input-quiet w-full h-20 text-xs mb-4"
                    maxLength={500}
                  />

                  <div className="flex gap-2 justify-end">
                    <button onClick={() => setReportOpen(false)} className="btn-quiet text-xs">
                      انصراف
                    </button>
                    <button
                      onClick={handleReport}
                      disabled={!reportReason}
                      className="btn-primary text-xs disabled:opacity-50"
                    >
                      ثبت گزارش
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
