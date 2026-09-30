interface WallControlsProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  onRandom: () => void;
}

export function WallControls({
  zoom,
  onZoomIn,
  onZoomOut,
  onReset,
  onRandom,
}: WallControlsProps) {
  return (
    <div className="absolute bottom-6 left-6 flex flex-col gap-2">
      <button
        onClick={onZoomIn}
        className="w-10 h-10 flex items-center justify-center bg-paper-100 border border-paper-300 text-ink-600 hover:bg-paper-200 transition-colors"
        aria-label="بزرگ‌نمایی"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 3v10M3 8h10" />
        </svg>
      </button>

      <button
        onClick={onZoomOut}
        className="w-10 h-10 flex items-center justify-center bg-paper-100 border border-paper-300 text-ink-600 hover:bg-paper-200 transition-colors"
        aria-label="کوچک‌نمایی"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 8h10" />
        </svg>
      </button>

      <button
        onClick={onReset}
        className="w-10 h-10 flex items-center justify-center bg-paper-100 border border-paper-300 text-ink-600 hover:bg-paper-200 transition-colors"
        aria-label="بازنشانی"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 8a6 6 0 1 1 1.76 4.24M2 12v-4h4" />
        </svg>
      </button>

      <div className="h-px bg-paper-300 my-1" />

      <button
        onClick={onRandom}
        className="px-3 py-2 text-xs bg-ink-800 text-paper-50 hover:bg-ink-700 transition-colors"
      >
        شکست تصادفی
      </button>
    </div>
  );
}
