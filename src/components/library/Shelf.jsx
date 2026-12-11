import { LIBRARY_TIMINGS } from '../../constants/libraryTimings';
import BookSpine from './BookSpine';

function Shelf({ books, selectedBookId, isDimmed, onSelectBook }) {
  return (
    <div
      className={`relative z-10 w-full transition-all duration-300 ${
        isDimmed ? 'opacity-35 blur-[2px] scale-[0.985]' : 'opacity-100 blur-0 scale-100'
      }`}
    >
      {/* Mobile swipe hint */}
      <p className="md:hidden text-[11px] uppercase tracking-[0.22em] text-subtext/70 text-center pb-1">
        Swipe shelf to browse, then Tap a book
      </p>

      {/* Horizontal shelf row (scroll-snapped on phones, centered on wide screens) */}
      <div className="overflow-x-auto snap-x snap-mandatory scroll-smooth pt-2 md:pt-4 px-4 md:px-8">
        <ul
          role="list"
          aria-label="Club books on shelf"
          className="shelf-row flex items-end justify-start min-[1420px]:justify-center gap-1.5 md:gap-2 min-w-max mx-auto list-none p-0 m-0"
        >
          {books.map((book, index) => (
            <BookSpine
              key={book.id}
              book={book}
              index={index}
              isSelected={selectedBookId === book.id}
              onSelect={onSelectBook}
              staggerStepMs={LIBRARY_TIMINGS.spineStaggerStepMs}
              entranceDurationMs={LIBRARY_TIMINGS.spineEntranceDurationMs}
              hoverTurnDurationMs={LIBRARY_TIMINGS.hoverTurnDurationMs}
            />
          ))}
        </ul>
      </div>

      {/* Wooden shelf plank */}
      <div className="library-wood-floor h-8 md:h-10 w-full" aria-hidden="true" />

      {/* Slight lift beneath the wooden shelf */}
      <div className="library-under-shelf h-2 md:h-3 w-full" aria-hidden="true" />
    </div>
  );
}

export default Shelf;
