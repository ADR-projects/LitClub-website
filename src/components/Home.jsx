import { useCallback, useEffect, useRef, useState } from 'react';
import { branding, icons } from '../assets/assets';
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

  const isMobileViewport = () =>
    typeof window !== 'undefined' && window.innerWidth < 768;

  const handleSelectBook = useCallback(
    (book) => {
      clearTimers();
      lastTriggerRef.current = document.activeElement;
      setActiveBook(book);

      if (prefersReducedMotion() || isMobileViewport()) {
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

    if (isMobileViewport()) {
      setPhase('returning');
      const mobileCloseTimer = setTimeout(() => {
        setActiveBook(null);
        setPhase('idle');
        requestAnimationFrame(() => lastTriggerRef.current?.focus());
      }, 280);
      timersRef.current.push(mobileCloseTimer);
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

        {/* Top corner action bar */}
        <div
          className={`relative z-10 w-full px-4 sm:px-6 pt-4 md:pt-5 transition-opacity duration-300 ${
            isOverlayOpen ? 'opacity-25' : 'opacity-100'
          }`}
        >
          <div className="max-w-7xl mx-auto flex items-start justify-between gap-3">
            {/* Top-left corner: GitHub, Mail, Instagram & LinkedIn */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <a
                href="https://github.com/ADR-projects/literary-club-site"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Star this repository on GitHub"
                className="inline-flex items-center justify-center gap-2 rounded border border-ternary/80 bg-[#160f0a]/80 backdrop-blur min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 px-2.5 sm:px-3 py-2 text-xs sm:text-sm text-subtext hover:border-textcolor hover:text-textcolor transition-colors"
              >
                <img src={icons.github} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">GitHub</span>
                <img src={icons.star} alt="" className="hidden sm:inline w-4 h-4" />
              </a>

              <a
                href="mailto:literary.club.gnit@gmail.com?subject=Query%20from%20Website&body=Hi%20Club!%20Lit%20Club%20Team,%0A%0Aliterary.club.gnit@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email GNIT Literary Club"
                className="inline-flex items-center justify-center gap-2 rounded border border-ternary/80 bg-[#160f0a]/80 backdrop-blur min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 px-2.5 sm:px-3 py-2 text-xs sm:text-sm text-subtext hover:border-textcolor hover:text-textcolor transition-colors"
              >
                <img src={icons.mail} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Mail</span>
              </a>

              <a
                href="https://www.instagram.com/literary.club.gnit/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GNIT Literary Club on Instagram"
                className="inline-flex items-center justify-center rounded-lg border border-ternary/80 bg-[#160f0a]/80 backdrop-blur min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 hover:border-textcolor transition-colors"
              >
                <img src={icons.instagram} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              <a
                href="https://www.linkedin.com/company/literary-club-gnit/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GNIT Literary Club on LinkedIn"
                className="inline-flex items-center justify-center rounded-lg border border-ternary/80 bg-[#160f0a]/80 backdrop-blur min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 hover:border-textcolor transition-colors"
              >
                <img src={icons.linkedin} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>

            {/* Top-right corner: credit beside Writing a Novel? CTA */}
            <div className="flex flex-wrap items-center justify-end gap-3 shrink-0">
              <p className="hidden sm:block text-xs text-subtext/80 tracking-wide">
                Built by{' '}
                <a
                  href="https://github.com/ADR-projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-textcolor/90 hover:text-textcolor underline underline-offset-2 transition-colors"
                >
                  ADR
                </a>{' '}
                &amp;{' '}
                <a
                  href="https://github.com/rascal46"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-textcolor/90 hover:text-textcolor underline underline-offset-2 transition-colors"
                >
                  T
                </a>
              </p>
              <a
                href="https://forms.gle/sxJwvQfzxAoGj6fz5"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 sm:gap-3 border border-textcolor/85 bg-[#160f0a]/80 backdrop-blur rounded min-h-[40px] sm:min-h-0 px-3 py-2 sm:px-4 sm:py-2.5 hover:bg-[#3d2818] transition-all"
              >
                <span className="text-lg sm:text-2xl text-textcolor" aria-hidden="true">
                  📖
                </span>
                <span className="hidden sm:block border-l border-[#6d4c26] pl-3 text-left">
                  <span className="block text-sm text-textcolor font-semibold leading-tight">
                    Writing a Novel?
                  </span>
                  <span className="block text-xs text-[#a68f6f]">Let us know</span>
                </span>
                <span className="sm:hidden text-xs font-medium text-textcolor">
                  Writing a Novel?
                </span>
                <span
                  className="hidden sm:inline text-xl text-textcolor group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Centered club heading with logo beside title */}
        <header
          className={`relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-1 pb-5 md:pb-7 text-center transition-opacity duration-300 ${
            isOverlayOpen ? 'opacity-25' : 'opacity-100'
          }`}
        >
          {/* <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.28em] sm:tracking-[0.35em] text-[#f5ebd6]/90 mb-2">
            Home of all bookworms @ GNIT
          </p> */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 mb-5 sm:mb-6 md:mb-7">
            <img
              src={branding.logo}
              alt="GNIT Literary Club logo"
              className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-md object-cover"
            />
            <h1 className="font-handwritten literary-heading-glow text-3xl sm:text-5xl md:text-6xl leading-[1.5] tracking-wide text-[#ffd84d]">
              Literary Club
            </h1>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-[#ead8b8]/95 max-w-xl mx-auto">
            Home of all Bookworms @ GNIT. Here's a bookshelf for you to explore our club, magazine, team, and events.
          </p>
          <p className="sm:hidden text-[11px] text-subtext/75 tracking-wide mt-2">
            Built by{' '}
            <a
              href="https://github.com/ADR-projects"
              target="_blank"
              rel="noopener noreferrer"
              className="text-textcolor/90 hover:text-textcolor underline underline-offset-2 transition-colors"
            >
              ADR
            </a>{' '}
            &amp;{' '}
            <a
              href="https://github.com/rascal46"
              target="_blank"
              rel="noopener noreferrer"
              className="text-textcolor/90 hover:text-textcolor underline underline-offset-2 transition-colors"
            >
              T
            </a>
          </p>
        </header>

        {/* Interactive 12-book shelf */}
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
