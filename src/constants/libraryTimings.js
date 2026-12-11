// Animation timings (in milliseconds) for the interactive Home bookshelf.
// Tweak any value here to adjust pacing.

export const LIBRARY_TIMINGS = {
  // Staggered spine entrance on initial load
  spineEntranceDurationMs: 560,
  spineStaggerStepMs: 65,

  // Hover spine-to-cover turn & neighbor slide-aside
  hoverTurnDurationMs: 680,

  // Opening sequence: spine pulls out & rotates -> cover opens -> card fades in
  pullOutDurationMs: 540,
  coverOpenDurationMs: 680,
  cardRevealDelayMs: 260,
  cardFadeDurationMs: 380,

  // Closing sequence (reverse): card fades -> cover closes -> book slides back
  closeCoverDelayMs: 180,
  closeSlideBackDelayMs: 560,
};
