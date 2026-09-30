interface HeaderProps {
  onSearch: (query: string) => void;
  onRandom: () => void;
}

export function Header({ onSearch, onRandom }: HeaderProps) {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-paper-50/80 backdrop-blur-sm border-b border-paper-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-sm font-medium text-ink-800 hover:text-ink-600 transition-colors">
          failure.ir
        </a>

        {/* Navigation */}
        <nav className="flex items-center gap-4">
          <a href="/" className="text-xs text-ink-500 hover:text-ink-700 transition-colors">
            دیوار
          </a>
          <a href="/submit" className="text-xs text-ink-500 hover:text-ink-700 transition-colors">
            ثبت شکست
          </a>
          <a href="/archive" className="text-xs text-ink-500 hover:text-ink-700 transition-colors">
            آرشیو
          </a>
          <a href="/about" className="text-xs text-ink-500 hover:text-ink-700 transition-colors">
            درباره
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="جستجو کد شکست..."
            className="input-quiet w-32 text-xs py-1.5"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSearch((e.target as HTMLInputElement).value);
              }
            }}
          />
          <button onClick={onRandom} className="btn-quiet text-xs py-1.5">
            شکست تصادفی
          </button>
        </div>
      </div>
    </header>
  );
}
