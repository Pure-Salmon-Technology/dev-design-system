// ─────────────────────────────────────────────────────────────────────────────
// Design Tokens; Motion
//
// THIS FILE IS THE SOURCE for durations, easings and the named keyframes the
// components reference.
//
// Motion here is functional, never decorative: it shows where a panel came from
// and confirms that a press registered. In a control room an animation that
// delays information is a defect, which is why nothing above 300ms exists
// except the row highlight; and that one is a fade-out, not a delay.
// ─────────────────────────────────────────────────────────────────────────────

export const durations = {
  'd-press':  { value: '120ms', use: 'Hover and click' },
  'd-fade':   { value: '140ms', use: 'Dimmed background of a dialog' },
  'd-rise':   { value: '160ms', use: 'Dialog opens' },
  'd-settle': { value: '180ms', use: 'Mobile swipe row settling back' },
  'd-travel': { value: '200ms', use: 'Switch moves · mobile scrim fade' },
  'd-slide':  { value: '220ms', use: 'Drawer slides in from the right' },
  'd-pop':    { value: '240ms', use: 'Toast appears · mobile centred confirm pop (0.94 → 1)' },
  'd-sheet':  { value: '280ms', use: 'Bottom sheet rise' },
  'd-hl':     { value: '1s',    use: 'Row highlight after a jump from a trend' },

  // Loading indicators. These are loops, not transitions: they run until the
  // work finishes, so they are deliberately slower than anything above.
  'd-spin':        { value: '700ms',  use: 'Loading spinner' },
  'd-spin-reduced':{ value: '2.4s',   use: 'Loading spinner when animations are turned off' },
  'd-shimmer':     { value: '1.4s',   use: 'Loading placeholder' },
  'd-indeterminate': { value: '1.1s', use: 'Progress bar without a known end' },
} as const

export const easings = {
  'e-default': { value: 'ease', use: 'Almost everything' },
  'e-linear':  { value: 'linear', use: 'Loading spinner' },
  'e-sheet':   { value: 'cubic-bezier(.2, .8, .2, 1)', use: 'Bottom sheet rise · decelerates hard at the end' },
} as const

/**
 * The named keyframes components reference by name. They are emitted into both
 * stylesheets, so an Ignition style class can set `animationName: dlgRise`
 * without the project defining its own copy.
 */
export const keyframes = {
  dlgFade: {
    use: 'Dimmed background of a dialog',
    css: 'from { opacity: 0 } to { opacity: 1 }',
  },
  dlgRise: {
    use: 'Dialog',
    css: 'from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none }',
  },
  msheetin: {
    use: 'Bottom sheet',
    css: 'from { transform: translateY(100%) } to { transform: translateY(0) }',
  },
  mpop: {
    use: 'Centred confirm',
    css: 'from { transform: scale(.94); opacity: 0 } to { transform: scale(1); opacity: 1 }',
  },
  mtoastin: {
    use: 'Toast',
    css: 'from { transform: translateY(14px); opacity: 0 } to { transform: translateY(0); opacity: 1 }',
  },
  njRowHl: {
    use: 'Alarm row after a jump from a trend',
    css: '0% { background: color-mix(in srgb, var(--PRIMARY) 26%, var(--SURFACE)) } 100% { background: var(--PRIMARY_BG) }',
  },
} as const

export type KeyframeName = keyof typeof keyframes
