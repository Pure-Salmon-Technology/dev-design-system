// ─────────────────────────────────────────────────────────────────────────────
// Design Tokens; Icon sizes
//
// THIS FILE IS THE SOURCE. Six sizes, all even.
//
// The rule that picks one: an icon's size follows the TEXT it sits with, not
// the container it sits in. A 16px glyph beside 14/20 body reads as part of the
// sentence; the same glyph in a 40px button still follows the label, not the
// button. Sizing by container is what produced thirteen different icon sizes
// across the app; 10, 11, 13, 15, 17, 19, 22, 23 and 26 all chosen per call
// site, none of them named.
//
// Every glyph is drawn on a 24×24 viewBox and rendered at one of these sizes.
// Stroke stays 2 at every size; it is NOT scaled with the glyph, or a small
// icon turns spindly and a large one turns fat. Colour always inherits
// currentColor so an icon cannot disagree with the text beside it.
// ─────────────────────────────────────────────────────────────────────────────

export const iconSizes = {
  'icon-12': { value: '12px', use: 'Inside a chip or badge' },
  'icon-14': { value: '14px', use: 'Beside normal text, in tables and links' },
  'icon-16': { value: '16px', use: 'The usual size: buttons, menus, card headers and fields' },
  'icon-20': { value: '20px', use: 'Sidebar, top bar, closing a dialog, steppers' },
  'icon-24': { value: '24px', use: 'Empty states and confirmation dialogs' },
  'icon-28': { value: '28px', use: 'Mobile screen hero only' },
} as const

/** Stroke width. Constant across sizes; the mobile active tab is the one exception. */
export const iconStroke = {
  'icon-stroke': { value: '2', use: 'Every icon at every size' },
  'icon-stroke-active': { value: '2.4', use: 'Active mobile tab only' },
} as const

// ─────────────────────────────────────────────────────────────────────────────
// The icon SET.
//
// Lucide, pinned at v0.469.0. Names below are Lucide's own kebab-case names and
// are the literal string the app passes to its Icon component; they are not
// labels chosen for this document. A name that is not on this list either does
// not exist in Lucide or is not used by NJORD; in both cases the icon silently
// renders as nothing, because the lookup returns null rather than throwing.
//
// Every glyph is a 24×24 outline at stroke 2, with round caps and joins, and
// inherits currentColor. Equipment symbols (pump, tank, valve, blower) are
// NOT icons and are not in Lucide; they are drawn SVG and live with the SCADA
// symbol set.
//
// `count` is how many times the application uses the icon. sync-icons.mjs updates it.
// ─────────────────────────────────────────────────────────────────────────────

export const iconSet = {
  library: 'lucide',
  version: '0.469.0',
  viewBox: '24',
  license: 'ISC',
  url: 'https://lucide.dev',
} as const

export type IconGroup = {
  title: string
  note?: string
  icons: readonly { readonly name: string; readonly count: number }[]
}

export const iconGroups: readonly IconGroup[] = [
  {
    title: 'Navigation & disclosure',
    note: 'Moving between places, opening and closing things.',
    icons: [
      { name: 'chevron-right', count: 60 },
      { name: 'chevron-down', count: 26 },
      { name: 'chevron-left', count: 12 },
      { name: 'chevron-up', count: 15 },
      { name: 'chevrons-up-down', count: 3 },
      { name: 'chevrons-left', count: 1 },
      { name: 'arrow-right', count: 18 },
      { name: 'arrow-left', count: 10 },
      { name: 'arrow-down-to-line', count: 5 },
      { name: 'corner-down-left', count: 1 },
      { name: 'x', count: 28 },
      { name: 'external-link', count: 3 },
      { name: 'square-arrow-out-up-right', count: 3 },
      { name: 'maximize-2', count: 11 },
      { name: 'move-diagonal-2', count: 3 },
      { name: 'panel-right-open', count: 2 },
      { name: 'log-out', count: 3 },
      { name: 'home', count: 1 },
      { name: 'menu', count: 1 },
      { name: 'log-in', count: 5 },
      { name: 'arrow-up', count: 2 },
      { name: 'arrow-down', count: 2 },
      { name: 'arrow-up-down', count: 1 },
      { name: 'maximize', count: 1 },
      { name: 'minimize-2', count: 1 },
      { name: 'panel-right-close', count: 1 },
      { name: 'dot', count: 1 },
      { name: 'compass', count: 1 },
    ],
  },
  {
    title: 'Actions',
    note: 'Things a user does. Edit is pencil.',
    icons: [
      { name: 'plus', count: 43 },
      { name: 'pencil', count: 33 },
      { name: 'trash-2', count: 20 },
      { name: 'download', count: 9 },
      { name: 'upload', count: 3 },
      { name: 'search', count: 28 },
      { name: 'sliders-horizontal', count: 26 },
      { name: 'send', count: 6 },
      { name: 'minus', count: 13 },
      { name: 'copy', count: 13 },
      { name: 'rotate-ccw', count: 10 },
      { name: 'undo-2', count: 6 },
      { name: 'repeat', count: 3 },
      { name: 'more-vertical', count: 3 },
      { name: 'eraser', count: 2 },
      { name: 'printer', count: 2 },
      { name: 'play', count: 2 },
      { name: 'pause', count: 2 },
      { name: 'power', count: 1 },
      { name: 'save', count: 1 },
      { name: 'hand', count: 2 },
      { name: 'filter', count: 3 },
      { name: 'filter-x', count: 1 },
      { name: 'eye', count: 7 },
      { name: 'eye-off', count: 6 },
      { name: 'unlock', count: 1 },
      { name: 'zoom-in', count: 3 },
      { name: 'zoom-out', count: 1 },
      { name: 'grip-vertical', count: 2 },
    ],
  },
  {
    title: 'Status & feedback',
    note: 'Alarms and confirmations.',
    icons: [
      { name: 'check', count: 25 },
      { name: 'check-circle-2', count: 5 },
      { name: 'check-circle', count: 1 },
      { name: 'check-square', count: 1 },
      { name: 'info', count: 29 },
      { name: 'alert-triangle', count: 50 },
      { name: 'bell', count: 7 },
      { name: 'bell-ring', count: 7 },
      { name: 'shield', count: 10 },
      { name: 'ban', count: 8 },
      { name: 'minus-circle', count: 1 },
      { name: 'help-circle', count: 3 },
      { name: 'life-buoy', count: 2 },
      { name: 'lock', count: 25 },
      { name: 'loader', count: 1 },
      { name: 'alert-circle', count: 2 },
      { name: 'alert-octagon', count: 4 },
      { name: 'bell-off', count: 7 },
      { name: 'shield-check', count: 3 },
      { name: 'shield-alert', count: 1 },
      { name: 'shield-plus', count: 1 },
      { name: 'circle-dot', count: 1 },
      { name: 'search-x', count: 8 },
      { name: 'inbox', count: 2 },
      { name: 'server-off', count: 1 },
      { name: 'phone-off', count: 2 },
    ],
  },
  {
    title: 'Data & trends',
    note: 'Charts, tables and values. Trend is line-chart.',
    icons: [
      { name: 'line-chart', count: 31 },
      { name: 'bar-chart-2', count: 9 },
      { name: 'chart-pie', count: 3 },
      { name: 'activity', count: 12 },
      { name: 'table-2', count: 8 },
      { name: 'columns-3', count: 5 },
      { name: 'layout-grid', count: 2 },
      { name: 'list', count: 4 },
      { name: 'list-checks', count: 4 },
      { name: 'gauge', count: 7 },
      { name: 'target', count: 1 },
      { name: 'crosshair', count: 5 },
      { name: 'ruler', count: 1 },
      { name: 'function-square', count: 2 },
      { name: 'layout-dashboard', count: 3 },
      { name: 'sheet', count: 1 },
      { name: 'calculator', count: 2 },
      { name: 'scale', count: 1 },
      { name: 'hash', count: 1 },
      { name: 'trending-down', count: 1 },
      { name: 'arrow-big-up-dash', count: 1 },
    ],
  },
  {
    title: 'Time & scheduling',
    icons: [
      { name: 'history', count: 32 },
      { name: 'calendar', count: 9 },
      { name: 'clock', count: 9 },
      { name: 'calendar-clock', count: 7 },
      { name: 'calendar-plus', count: 5 },
      { name: 'alarm-clock', count: 4 },
      { name: 'timer', count: 2 },
      { name: 'clock-4', count: 1 },
      { name: 'calendar-x', count: 1 },
    ],
  },
  {
    title: 'Documents & records',
    icons: [
      { name: 'clipboard-list', count: 11 },
      { name: 'file-text', count: 8 },
      { name: 'file-bar-chart', count: 2 },
      { name: 'clipboard-check', count: 3 },
      { name: 'notebook-pen', count: 12 },
      { name: 'book-open', count: 4 },
      { name: 'message-square', count: 5 },
      { name: 'message-square-text', count: 1 },
      { name: 'archive', count: 5 },
      { name: 'file-plus', count: 2 },
      { name: 'file-up', count: 1 },
      { name: 'file-x', count: 1 },
      { name: 'file-clock', count: 1 },
      { name: 'file-pen-line', count: 1 },
      { name: 'file-warning', count: 2 },
      { name: 'mail', count: 2 },
      { name: 'mail-check', count: 1 },
    ],
  },
  {
    title: 'Structure & hierarchy',
    note: 'Facility tree, systems and grouping.',
    icons: [
      { name: 'folder-tree', count: 5 },
      { name: 'folder', count: 10 },
      { name: 'folder-plus', count: 5 },
      { name: 'folder-open', count: 3 },
      { name: 'folder-search', count: 4 },
      { name: 'layers', count: 8 },
      { name: 'box', count: 3 },
      { name: 'package', count: 4 },
      { name: 'building-2', count: 5 },
      { name: 'map', count: 7 },
      { name: 'map-pin', count: 2 },
      { name: 'workflow', count: 7 },
      { name: 'git-merge', count: 5 },
      { name: 'git-commit-horizontal', count: 3 },
      { name: 'square', count: 2 },
      { name: 'folder-input', count: 2 },
      { name: 'container', count: 1 },
      { name: 'package-plus', count: 1 },
      { name: 'globe', count: 1 },
    ],
  },
  {
    title: 'Domain · RAS process & fish',
    note: 'Fish, water and feeding.',
    icons: [
      { name: 'zap', count: 15 },
      { name: 'utensils', count: 20 },
      { name: 'wrench', count: 10 },
      { name: 'droplets', count: 5 },
      { name: 'waves', count: 12 },
      { name: 'thermometer', count: 1 },
      { name: 'fish', count: 8 },
      { name: 'heart-pulse', count: 2 },
      { name: 'flask-conical', count: 6 },
      { name: 'recycle', count: 3 },
      { name: 'cpu', count: 1 },
      { name: 'fan', count: 1 },
      { name: 'wind', count: 1 },
      { name: 'droplet', count: 3 },
      { name: 'egg', count: 2 },
      { name: 'fish-off', count: 3 },
      { name: 'thermometer-snowflake', count: 1 },
    ],
  },
  {
    title: 'People & devices',
    icons: [
      { name: 'user', count: 13 },
      { name: 'users', count: 9 },
      { name: 'smartphone', count: 5 },
      { name: 'monitor', count: 8 },
      { name: 'phone', count: 7 },
      { name: 'user-round', count: 1 },
      { name: 'user-check', count: 1 },
      { name: 'user-cog', count: 2 },
      { name: 'user-x', count: 1 },
      { name: 'phone-call', count: 3 },
      { name: 'radio', count: 2 },
      { name: 'radio-tower', count: 1 },
    ],
  },
  {
    title: 'Settings & appearance',
    icons: [
      { name: 'palette', count: 1 },
      { name: 'star', count: 5 },
      { name: 'settings', count: 5 },
      { name: 'sparkles', count: 1 },
    ],
  },
]

/** Every icon name in the set, flattened. */
export const iconNames: readonly string[] = iconGroups.flatMap((g) =>
  g.icons.map((i) => i.name),
)
