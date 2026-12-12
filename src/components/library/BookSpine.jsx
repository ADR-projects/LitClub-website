import { BookOpen } from 'lucide-react';

function BookSpine({
  book,
  index,
  isSelected,
  onSelect,
  staggerStepMs,
  entranceDurationMs,
  hoverTurnDurationMs,
}) {
  const responsiveHeight = `calc(var(--shelf-base-h) * ${book.heightRatio})`;
  const isLightSpine = book.labelStyle === 'embossed-dark';
  const isPlate = book.labelStyle === 'plate';

  return (
    <li
      className="book-spine-item snap-center shrink-0 flex items-end"
      style={{
        '--sibling-index': index + 1,
        '--stagger-step': `${staggerStepMs}ms`,
        '--entrance-duration': `${entranceDurationMs}ms`,
        '--hover-turn-duration': `${hoverTurnDurationMs}ms`,
        '--spine-w': `${book.spineWidth}px`,
        '--cover-w': '248px',
      }}
    >
      <button
        type="button"
        onClick={() => onSelect(book)}
        aria-label={`Open ${book.title}: ${book.subtitle}`}
        aria-pressed={isSelected}
        style={{ height: responsiveHeight }}
        className={`book-spine-btn cursor-pointer text-left select-none ${
          isSelected ? 'is-selected' : ''
        }`}
      >
        {/* Front spine face */}
        <span
          className="book-spine-front flex flex-col justify-between py-4 px-2"
          style={{ backgroundColor: book.spineColor }}
        >
          {/* Top white page-block bevel */}
          <span className="book-spine-pages-top" aria-hidden="true" />

          {/* Top double gilt band */}
          <span
            className={`book-spine-band block w-full ${isLightSpine ? 'is-dark-band' : ''}`}
            aria-hidden="true"
          />

          {/* Spine title: cream bookplate OR direct embossed stacked serif */}
          {isPlate ? (
            <span className="book-spine-label rounded-[2px] px-1.5 md:px-2 py-3 md:py-4 my-2 md:my-3 flex items-center justify-center text-center">
              <span className="font-serif font-medium text-[13px] md:text-[17px] leading-[1.2] tracking-tight">
                {book.spineTitle}
              </span>
            </span>
          ) : (
            <span className="px-1.5 md:px-2 py-2.5 md:py-3 my-auto flex items-center justify-center text-center">
              <span
                className={`font-serif font-medium text-[13px] md:text-[17px] leading-[1.2] tracking-tight ${
                  isLightSpine ? 'text-[#2b1a10]' : 'text-[#f2dfc0]'
                }`}
              >
                {book.spineTitle}
              </span>
            </span>
          )}

          {/* Book icon + bottom gilt band */}
          <span className="flex flex-col items-center gap-2.5 mt-auto" aria-hidden="true">
            <BookOpen
              className={`w-4 h-4 ${isLightSpine ? 'text-[#5b432c]' : 'text-textcolor/85'}`}
              strokeWidth={1.75}
            />
            <span
              className={`book-spine-band block w-full ${isLightSpine ? 'is-dark-band' : ''}`}
            />
          </span>
        </span>

        {/* Attached 3D front cover that turns flush into place on hover */}
        <span
          aria-hidden="true"
          className="book-spine-cover-face flex flex-col justify-between p-4 text-center"
          style={{ backgroundColor: book.spineColor }}
        >
          {/* Matching top white page-edge strip across the turned cover */}
          <span className="book-cover-pages-top" />

          <span className="h-full flex flex-col justify-between pt-1.5 pb-0.5">
            {/* Large serif title */}
            <span
              className={`font-serif text-xl md:text-2xl leading-tight px-1 ${
                isLightSpine ? 'text-[#2b1a10]' : 'text-textcolor'
              }`}
            >
              {book.title}
            </span>

            {/* Cover illustration slot (supports dual photos, square, or tall portrait) */}
            <span
              className={`my-2.5 flex-1 min-h-0 flex justify-center ${
                book.coverSquare || book.coverImages?.length > 1 ? 'items-center' : 'items-stretch'
              }`}
            >
              {book.coverImages?.length > 1 ? (
                <span className="w-full border-2 border-[#d8c4a0]/80 bg-[#f6ebd4] p-1.5 shadow-md grid grid-cols-2 gap-1.5">
                  {book.coverImages.map((img) => (
                    <span key={img.name} className="aspect-[3/4] overflow-hidden bg-[#2a1f15] block">
                      <img
                        src={img.src}
                        alt=""
                        className="w-full h-full object-cover object-top"
                      />
                    </span>
                  ))}
                </span>
              ) : book.coverImage ? (
                <span
                  className={`border-2 border-[#d8c4a0]/80 bg-[#f6ebd4] p-1 shadow-md overflow-hidden block ${
                    book.coverSquare ? 'w-full aspect-square' : 'w-full h-full'
                  }`}
                >
                  <img
                    src={book.coverImage}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </span>
              ) : (
                <span className="w-full h-full border-2 border-[#d8c4a0]/75 bg-[#f5ead4]/95 p-3 flex flex-col items-center justify-center gap-2 shadow-inner">
                  <span className="text-5xl">{book.coverEmoji}</span>
                  <span className="font-serif text-xs text-[#4a321d] leading-snug">
                    {book.subtitle}
                  </span>
                </span>
              )}
            </span>

            {/* Bottom edition label flanked by rules */}
            <span
              className={`flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.25em] ${
                isLightSpine ? 'text-[#3d2817]/85' : 'text-[#f5ebd6]/85'
              }`}
            >
              <span className="h-px w-4 bg-current opacity-50" />
              <span>{book.editionLabel}</span>
              <span className="h-px w-4 bg-current opacity-50" />
            </span>
          </span>
        </span>
      </button>
    </li>
  );
}

export default BookSpine;
