/**
 * @module models/AuthModel.ts
 * Domain models, seed fixtures, and constants for the Auth module.
 */
import type { FooterLink } from '../types';

export const BRAND_CONTENT = {
  name: 'INFLIQ',
  taglinePrefix: 'Redefines how the world ',
  taglineHighlightPrimary: 'connects',
  taglineHighlightSecondary: 'instant,',
  taglineSuffix: ' intelligent, and infinitely inspiring.',
  copyright: '© 2026 INFLIQ',
};

export const FOOTER_LINKS: FooterLink[] = [
  { label: 'About', route: 'settings', section: 'about' },
  { label: 'Blog', route: 'buzz' },
  { label: 'Jobs', route: 'community' },
  { label: 'Help', route: 'settings', section: 'help' },
  { label: 'API', route: 'settings', section: 'tools' },
  { label: 'Privacy', route: 'settings', section: 'friends-social' },
  { label: 'Terms', route: 'settings', section: 'about' },
  { label: 'Contact', route: 'settings', section: 'help' },
  { label: 'Infliq Verified', route: 'settings', section: 'verified' },
];

export const INITIAL_AUTH_STATE = {
  identifier: 'Michel.jordan@mail.com',
  password: '••••••••••',
  rememberMe: true,
};
