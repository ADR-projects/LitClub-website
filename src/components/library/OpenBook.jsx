import { useEffect, useRef } from 'react';
import { LIBRARY_TIMINGS } from '../../constants/libraryTimings';
import BookDetailCard from './BookDetailCard';

function OpenBook({ book, phase, onClose }) {
  const closeBtnRef = useRef(null);
  const isCoverOpen = phase === 'open';
  const isExiting = phase === 'returning';
  const isEntering = phase === 'pulling';

  // Move focus to the detail card's close button when opened
  useEffect(() => {
    closeBtnRef.current?.focus();
  }, [book.id]);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="open-book-title"
      className={`open-book-backdrop fixed inset-0 z-50 flex items-start md:items-center justify-center p-4 md:p-8 overflow-y-auto ${
        isExiting ? 'is-exiting' : ''
      }`}
      style={{
        '--pull-duration': `${LIBRARY_TIMINGS.pullOutDurationMs}ms`,
        '--open-duration': `${LIBRARY_TIMINGS.coverOpenDurationMs}ms`,
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Left-center 3D book spread + right-side detail card */}
      <div className="open-book-layout w-full max-w-7xl flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 lg:gap-8 pointer-events-none my-auto pb-[46dvh] md:pb-0">
        <div
          className={`open-book-stage pointer-events-auto ${
            isCoverOpen ? 'is-open' : ''
          } ${isEntering ? 'is-pulling' : ''} ${isExiting ? 'is-returning' : ''}`}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="open-book-body">
            {/* Stationary right page (cream paper + quote + illustration) */}
            <div className="book-page book-right-page">
              <div className="book-gutter-shadow-right" aria-hidden="true" />
              <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5 md:p-8">
                {/* Mobile single-page header */}
                <div className="md:hidden border-b border-[#d5c3a1] pb-1.5 mb-2">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#7a5c3a]">
                    From the library of GNIT
                  </p>
                  <p className="font-serif text-base font-semibold text-[#2b1a10] leading-tight">
                    {book.title}
                  </p>
                </div>

                {/* Illustration slot */}
                <div className="flex-1 flex items-center justify-center my-1 md:my-2 min-h-0">
                  {book.coverImages?.length > 1 ? (
                    <div className="grid grid-cols-2 gap-2 md:gap-3 w-full max-w-[195px] sm:max-w-[230px] md:max-w-[300px]">
                      {book.coverImages.map((img) => (
                        <div key={img.name} className="flex flex-col items-center">
                          <img
                            src={img.src}
                            alt={img.name}
                            className="w-full aspect-square md:aspect-[3/4] rounded shadow-md border border-[#cbb793] object-cover object-top"
                          />
                          <span className="mt-1 text-[9px] sm:text-[10px] md:text-xs font-serif text-[#4a321d] text-center leading-tight">
                            {img.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : book.coverImage ? (
                    <img
                      src={book.coverImage}
                      alt={`${book.title} illustration`}
                      className={
                        book.coverSquare
                          ? 'w-28 h-28 sm:w-36 sm:h-36 md:w-60 md:h-60 rounded shadow-md border border-[#cbb793] object-cover'
                          : 'max-h-28 sm:max-h-40 md:max-h-72 w-auto max-w-full rounded shadow-md border border-[#cbb793] object-cover'
                      }
                    />
                  ) : (
                    <div
                      className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full border border-[#cbb793] bg-[#efe2c6] flex items-center justify-center text-4xl md:text-6xl shadow-inner"
                      aria-hidden="true"
                    >
                      {book.coverEmoji}
                    </div>
                  )}
                </div>

                {/* Italic serif quote */}
                <blockquote className="font-serif italic text-[11px] sm:text-xs md:text-[15px] leading-snug md:leading-relaxed text-[#3a2618] border-t border-[#d8c7a8] pt-2 md:pt-3.5 line-clamp-3 md:line-clamp-none">
                  {book.quote}
                </blockquote>
              </div>
            </div>

            {/* Rotating front cover (rotates open on desktop to reveal left cream page) */}
            <div className="book-cover-leaf">
              {/* Front cover face (CSS-generated) */}
              <div
                className="book-cover-front flex flex-col justify-between p-6 md:p-7 text-center"
                style={{ backgroundColor: book.spineColor }}
              >
                <div className="border border-textcolor/45 h-full rounded-sm p-5 flex flex-col justify-between">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-textcolor/80">
                    GNIT Literary Club
                  </span>

                  <div className="space-y-3 my-auto">
                    {book.coverImages?.length > 1 ? (
                      <div className="grid grid-cols-2 gap-2.5 w-full max-w-[260px] mx-auto">
                        {book.coverImages.map((img) => (
                          <img
                            key={img.name}
                            src={img.src}
                            alt=""
                            className="w-full aspect-[3/4] object-cover object-top rounded-sm border border-textcolor/40 shadow-md"
                          />
                        ))}
                      </div>
                    ) : book.coverImage ? (
                      <img
                        src={book.coverImage}
                        alt=""
                        className={
                          book.coverSquare
                            ? 'w-44 h-44 md:w-52 md:h-52 mx-auto object-cover rounded-sm border border-textcolor/40 shadow-md'
                            : 'w-44 h-60 md:w-48 md:h-64 mx-auto object-cover rounded-sm border border-textcolor/40 shadow-md'
                        }
                      />
                    ) : (
                      <div
                        className="w-20 h-20 mx-auto rounded-full border border-textcolor/45 bg-black/20 flex items-center justify-center text-4xl"
                        aria-hidden="true"
                      >
                        {book.coverEmoji}
                      </div>
                    )}
                    <h3 className="font-serif text-2xl md:text-[26px] text-textcolor leading-snug">
                      {book.title}
                    </h3>
                    <p className="text-sm text-[#f5ebd6]/85">{book.subtitle}</p>
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#f5ebd6]/75 border-t border-textcolor/30 pt-2.5">
                    {book.editionLabel}
                  </span>
                </div>
              </div>

              {/* Inside-left cream page (visible once cover opens) */}
              <div className="book-page book-cover-back">
                <div className="book-gutter-shadow-left" aria-hidden="true" />
                <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-8 text-center">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-[#7a5c3a]">
                    From the library of
                  </p>

                  <div className="my-auto space-y-3.5 border-y border-[#d5c3a1] py-7">
                    <p className="font-serif text-xs uppercase tracking-[0.2em] text-[#6d4c26]">
                      GNIT Literary Club
                    </p>
                    <p className="font-serif text-2xl md:text-[26px] text-[#2b1a10] leading-snug">
                      {book.title}
                    </p>
                    <p className="text-sm text-[#5c4028]">{book.subtitle}</p>
                  </div>

                  <p className="text-[11px] uppercase tracking-[0.25em] text-[#7a5c3a]">
                    {book.editionLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right-side detail card (bottom sheet on mobile) */}
        <BookDetailCard
          book={book}
          isVisible={isCoverOpen}
          closeBtnRef={closeBtnRef}
          onClose={onClose}
        />
      </div>
    </div>
  );
}

export default OpenBook;
