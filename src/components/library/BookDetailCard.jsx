import { ExternalLink, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LIBRARY_TIMINGS } from '../../constants/libraryTimings';

function BookDetailCard({ book, isVisible, closeBtnRef, onClose }) {
  return (
    <aside
      aria-label={`${book.title} details`}
      style={{
        '--card-delay': `${LIBRARY_TIMINGS.cardRevealDelayMs}ms`,
        '--card-duration': `${LIBRARY_TIMINGS.cardFadeDurationMs}ms`,
      }}
      className={`book-detail-card pointer-events-auto w-full md:w-[400px] lg:w-[435px] shrink-0 rounded-2xl border border-ternary/85 bg-[#160f0a]/92 backdrop-blur-md text-subtext shadow-2xl p-6 md:p-7 flex flex-col gap-4 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:rounded-b-none max-md:max-h-[46vh] max-md:overflow-y-auto ${
        isVisible ? 'is-visible' : ''
      }`}
      onClick={(event) => event.stopPropagation()}
    >
      {/* Header row with title & close button */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-textcolor/80 mb-1">
            Volume {String(book.order).padStart(2, '0')} · {book.editionLabel}
          </p>
          <h2
            id="open-book-title"
            className="font-serif text-2xl md:text-3xl text-textcolor leading-tight"
          >
            {book.title}
          </h2>
          <p className="text-sm text-[#e8dcc4]/85 mt-0.5">{book.subtitle}</p>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={`Close ${book.title}`}
          className="shrink-0 w-9 h-9 rounded-full border border-ternary bg-statusbars/80 text-textcolor hover:bg-ternary/80 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-textcolor cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Blurb */}
      <p className="text-sm md:text-[15px] leading-relaxed text-[#e8dcc4]/90">
        {book.blurb}
      </p>

      {/* Three stats */}
      <dl className="grid grid-cols-3 gap-2.5 border-y border-ternary/60 py-3">
        {book.stats.map((stat) => (
          <div key={stat.label}>
            <dt className="text-[10px] uppercase tracking-wider text-subtext/75">
              {stat.label}
            </dt>
            <dd className="text-xs md:text-sm font-semibold text-textcolor mt-0.5">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Section highlights */}
      {book.highlights?.length > 0 && (
        <ul className="space-y-1.5 text-xs md:text-sm text-subtext max-h-28 overflow-y-auto pr-1">
          {book.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-textcolor mt-0.5" aria-hidden="true">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Quote block with left border */}
      <blockquote className="border-l-2 border-textcolor pl-3.5 py-0.5 font-serif italic text-xs md:text-sm text-[#f5ebd6]/85">
        {book.quote}
      </blockquote>

      {/* Actions & ESC hint */}
      <div className="pt-1 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-3">
          {book.external ? (
            <a
              href={book.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-lg bg-textcolor hover:bg-[#d8ab04] text-primary font-semibold text-sm md:text-base px-5 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-textcolor"
            >
              <span>{book.ctaLabel}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              to={book.routeTo}
              className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-lg bg-textcolor hover:bg-[#d8ab04] text-primary font-semibold text-sm md:text-base px-5 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-textcolor"
            >
              <span>{book.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}

          {book.external && book.routeTo && (
            <Link
              to={book.routeTo}
              className="inline-flex items-center justify-center rounded-lg border border-ternary bg-statusbars/70 hover:bg-ternary/70 text-[#f5ebd6] text-xs md:text-sm px-4 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-textcolor"
            >
              {book.routeLabel || 'View Page'}
            </Link>
          )}
        </div>

        <p className="text-[11px] tracking-wide text-subtext/70 text-center">
          Press ESC to close
        </p>
      </div>
    </aside>
  );
}

export default BookDetailCard;
