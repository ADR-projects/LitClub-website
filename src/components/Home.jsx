import { useCallback, useEffect, useRef, useState } from 'react';
import { assets } from '../assets/assets';
import { LIBRARY_TIMINGS } from '../constants/libraryTimings';
import { CLUB_BOOKS, ROOM_BACKGROUND_IMAGE } from '../data/books';
import OpenBook from './library/OpenBook';
import Shelf from './library/Shelf';
import '../styles/library.css';

function Home() {
  const [activeBook, setActiveBook] = useState(null);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'pulling' | 'open' | 'closing-cover' | 'returning'
  const timersRef = useRef([]);
  const lastTriggerRef = useRef(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleSelectBook = useCallback(
    (book) => {
      clearTimers();
      lastTriggerRef.current = document.activeElement;
      setActiveBook(book);

      if (prefersReducedMotion()) {
        setPhase('open');
        return;
      }

      setPhase('pulling');
      const openTimer = setTimeout(() => {
        setPhase('open');
      }, LIBRARY_TIMINGS.pullOutDurationMs);

      timersRef.current.push(openTimer);
    },
    [clearTimers],
  );

  const handleCloseBook = useCallback(() => {
    if (!activeBook || phase === 'closing-cover' || phase === 'returning') {
      return;
    }

    clearTimers();

    if (prefersReducedMotion()) {
      setActiveBook(null);
      setPhase('idle');
      requestAnimationFrame(() => lastTriggerRef.current?.focus());
      return;
    }

    setPhase('closing-cover');

    const slideBackTimer = setTimeout(() => {
      setPhase('returning');
    }, LIBRARY_TIMINGS.closeSlideBackDelayMs);

    const finishTimer = setTimeout(() => {
      setActiveBook(null);
      setPhase('idle');
      requestAnimationFrame(() => lastTriggerRef.current?.focus());
    }, LIBRARY_TIMINGS.closeSlideBackDelayMs + LIBRARY_TIMINGS.pullOutDurationMs);

    timersRef.current.push(slideBackTimer, finishTimer);
  }, [activeBook, phase, clearTimers]);

  const isOverlayOpen = Boolean(activeBook);

  return (
    <>
      <main
        aria-label="GNIT Literary Club Reading Room"
        inert={isOverlayOpen}
        className="library-room flex flex-col justify-between"
      >
        {/* Photo layer: drop your own image at public/library/room.jpg (1920x1080) */}
        <div
          className="library-room-photo"
          style={{ backgroundImage: `url(${ROOM_BACKGROUND_IMAGE})` }}
          aria-hidden="true"
        />
        <div className="library-room-vignette" aria-hidden="true" />
        <div className="library-window-glow" aria-hidden="true" />

        {/* Top bar: corner links + centered club heading */}
        <header
          className={`relative z-10 px-4 sm:px-6 pt-4 md:pt-6 transition-opacity duration-300 ${
            isOverlayOpen ? 'opacity-25' : 'opacity-100'
          }`}
        >
          <div className="max-w-7xl mx-auto flex flex-col gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-start">
            {/* Top-left corner: GitHub & Mail buttons */}
            <div className="flex items-center justify-between lg:justify-start gap-2.5">
              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com/ADR-projects/literary-club-site"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Star this repository on GitHub"
                  className="inline-flex items-center gap-2 rounded-lg border border-ternary/80 bg-[#160f0a]/80 backdrop-blur px-3 py-2 text-xs sm:text-sm text-subtext hover:border-textcolor hover:text-textcolor transition-colors group"
                >
                  <img src={assets.github} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="hidden sm:inline">GitHub</span>
                  <img src={assets.star} alt="" className="w-4 h-4" />
                </a>

                <a
                  href="mailto:literary.club.gnit@gmail.com?subject=Query%20from%20Website&body=Hi%20Club!%20Lit%20Club%20Team,%0A%0Aliterary.club.gnit@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email GNIT Literary Club"
                  className="inline-flex items-center gap-2 rounded-lg border border-ternary/80 bg-[#160f0a]/80 backdrop-blur px-3 py-2 text-xs sm:text-sm text-subtext hover:border-textcolor hover:text-textcolor transition-colors"
                >
                  <img src={assets.mail} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Mail</span>
                </a>
              </div>

              {/* Compact mobile-only Writing a Novel button */}
              <a
                href="https://forms.gle/sxJwvQfzxAoGj6fz5"
                target="_blank"
                rel="noopener noreferrer"
                className="lg:hidden inline-flex items-center gap-2 rounded-lg border border-textcolor/80 bg-[#160f0a]/80 backdrop-blur px-3 py-2 text-xs text-textcolor hover:bg-[#3d2818] transition-colors"
              >
                <span aria-hidden="true">📖</span>
                <span>Writing a Novel?</span>
              </a>
            </div>

            {/* Center club heading */}
            <div className="text-center">
              <p className="text-[11px] md:text-xs uppercase tracking-[0.35em] text-subtext/85 mb-1.5">
                Guru Nanak Institute of Technology
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-wide text-textcolor mb-2">
                Literary Club
              </h1>
              <p className="text-sm md:text-base text-subtext max-w-xl mx-auto">
                Hover a book to peek at its cover, then pull it off the shelf to explore our club, magazine, team, and events.
              </p>
            </div>

            {/* Top-right corner: Writing a Novel? CTA (desktop) */}
            <div className="hidden lg:flex justify-end">
              <a
                href="https://forms.gle/sxJwvQfzxAoGj6fz5"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 border border-textcolor/85 bg-[#160f0a]/80 backdrop-blur rounded-xl px-4 py-2.5 hover:bg-[#3d2818] transition-all"
              >
                <span className="text-2xl text-textcolor" aria-hidden="true">
                  📖
                </span>
                <div className="border-l border-[#6d4c26] pl-3 text-left">
                  <div className="text-sm text-textcolor font-semibold leading-tight">
                    Writing a Novel?
                  </div>
                  <div className="text-xs text-[#a68f6f]">Let us know</div>
                </div>
                <span
                  className="text-xl text-textcolor group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </header>

        {/* Interactive 10-book shelf */}
        <Shelf
          books={CLUB_BOOKS}
          selectedBookId={activeBook?.id ?? null}
          isDimmed={isOverlayOpen}
          onSelectBook={handleSelectBook}
        />
      </main>

      {/* 3D OpenBook + Detail Card modal overlay */}
      {activeBook && (
        <OpenBook book={activeBook} phase={phase} onClose={handleCloseBook} />
      )}
    </>
  );
}

export default Home;
