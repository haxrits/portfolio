/**
 * PROJECT ORION — APPLICATION CONSTANTS & ANCHORS
 */

export const NAV_SECTIONS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'writings', label: 'Writings', href: '#writings' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack',
  'Systems',
  'AI/ML',
  'Open Source',
] as const;

export const KEYBOARD_SHORTCUTS = {
  COMMAND_PALETTE: 'k',
  SEARCH: 's',
  ESCAPE: 'Escape',
} as const;
