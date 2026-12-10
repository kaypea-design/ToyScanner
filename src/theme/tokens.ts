// Design tokens for Greenlight screens.
// Keep these in sync with the Figma file (see design/FIGMA.md).
export const colors = {
  background: '#F7F7F5',
  surface: '#FFFFFF',
  ink: '#1A1A1A',
  inkMuted: '#5F5E5A',
  inkBody: '#4A4A4A',
  inkFaint: '#8A8A8A',
  brand: '#1F6F5C',
  viewfinder: '#1C1C1C',
  danger: '#C62828',
  dangerSurface: '#FDECEA',
  warning: '#B26A00',
  warningText: '#7A4A00',
  warningSurface: '#FFF4E0',
  border: '#E4E2DC',
} as const;

export const radius = { card: 16, button: 12, viewfinder: 20, pill: 999 } as const;

export const type = {
  title: 22,
  heading: 18,
  body: 14,
  label: 13,
  caption: 12,
  button: 16,
} as const;
