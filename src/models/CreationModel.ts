/**
 * @module models/CreationModel.ts
 * Domain models, seed fixtures, and constants for the Creation module.
 */
import type { AudioTrack, LiveMessage, PostTypeOption, StudioFilter, StudioMediaItem } from '../types';
import { MEDIA } from './MediaModel';

export const NEW_POST_TYPES: PostTypeOption[] = [
  { id: 'post', label: 'Create a post' },
  { id: 'short', label: 'Create a short' },
  { id: 'story', label: 'Create a story' },
  { id: 'live', label: 'Go live' },
  { id: 'hashtag', label: 'Ghost note' },
  { id: 'verified-voice', label: 'Verified voice' },
];

export const STUDIO_FILTERS: StudioFilter[] = [
  { id: 'aura', name: 'Aura', css: 'saturate(1.22) brightness(1.04)' },
  { id: 'nova', name: 'Nova', css: 'sepia(0.25) saturate(1.45) contrast(1.05)' },
  { id: 'velvet', name: 'Velvet', css: 'contrast(1.12) hue-rotate(-14deg) saturate(1.2)' },
  { id: 'prism', name: 'Prism', css: 'hue-rotate(38deg) saturate(1.25)' },
  { id: 'drift', name: 'Drift', css: 'brightness(1.08) contrast(0.95) saturate(1.1)' },
  { id: 'eclipse', name: 'Eclipse', css: 'grayscale(1) contrast(1.15)' },
  { id: 'bloom', name: 'Bloom', css: 'brightness(1.1) saturate(1.18)' },
  { id: 'flare', name: 'Flare', css: 'hue-rotate(25deg) brightness(1.06)' },
  { id: 'original', name: 'Original', css: 'none' },
  { id: 'pulse', name: 'Pulse', css: 'brightness(1.12) sepia(0.12) saturate(1.3)' },
  { id: 'noir', name: 'Noir', css: 'contrast(1.35) saturate(1.4) hue-rotate(-18deg)' },
  { id: 'halo', name: 'Halo', css: 'brightness(1.08) contrast(0.92) saturate(0.82)' },
];

export const STUDIO_MEDIA_GALLERY: StudioMediaItem[] = [
  { id: 'm1', label: 'Image.Jpg', src: MEDIA.studio.media[0] },
  { id: 'm2', label: 'Image.Jpg', src: MEDIA.studio.media[1] },
  { id: 'm3', label: 'Image.Jpg', src: MEDIA.studio.media[2] },
  { id: 'm4', label: 'Image.Jpg', src: MEDIA.studio.media[3] },
  { id: 'm5', label: 'Image.Jpg', src: MEDIA.studio.media[4] },
  { id: 'm6', label: 'Image.Jpg', src: MEDIA.studio.media[5] },
];

export const AUDIO_TRACKS: AudioTrack[] = [
  { id: 'a1', title: 'Echoes of Tomorrow', artist: 'Melody Maker', bpm: '120k', duration: '1:30', cover: MEDIA.studio.audio[0] },
  { id: 'a2', title: 'Whispers in the Wind', artist: 'Harmony Weaver', bpm: '120k', duration: '1:30', cover: MEDIA.studio.audio[1] },
  { id: 'a3', title: 'Chasing Stars', artist: 'Sound Sculptor', bpm: '120k', duration: '1:30', cover: MEDIA.studio.audio[2] },
  { id: 'a4', title: 'Dreamcatcher', artist: 'Acoustic Alchemist', bpm: '120k', duration: '1:30', cover: MEDIA.studio.audio[3] },
  { id: 'a5', title: 'Melody of the Moon', artist: 'Sonic Artisan', bpm: '120k', duration: '1:30', cover: MEDIA.studio.audio[4] },
  { id: 'a6', title: 'Symphony of Dreams', artist: 'Beat Architect', bpm: '120k', duration: '1:30', cover: MEDIA.studio.audio[0] },
  { id: 'a7', title: 'Echoes of the Past', artist: 'Soundscape Artist', bpm: '120k', duration: '1:30', cover: MEDIA.studio.audio[2] },
];

export const INITIAL_LIVE_MESSAGES: LiveMessage[] = [
  { id: 'l1', user: 'Rahul_07', text: 'Anyone here from Hyderabad?' },
  { id: 'l2', user: 'PriyaDesigns', text: 'Just finished my project finally 😊' },
  { id: 'l3', user: 'TechGuru99', text: 'Bro the update is live now, check it!' },
  { id: 'l4', user: 'Sneha_Art', text: 'Wow this looks amazing 🔥' },
  { id: 'l5', user: 'ArjunK', text: 'Can someone share the link again?' },
  { id: 'l6', user: 'Megha_23', text: 'Good evening everyone!' },
  { id: 'l7', user: 'Vikram_OP', text: 'Facing login issue, is it only me?' },
  { id: 'l8', user: 'FoodieRavi', text: 'Ordered biryani while watching this 😂' },
  { id: 'l9', user: 'AnjaliWrites', text: 'This discussion is actually helpful 👍' },
  { id: 'l10', user: 'Devil_XD', text: 'Lag ho raha hai thoda 🤔' },
  { id: 'l11', user: 'KarthikUI', text: 'Waiting for the demo to start.' },
  { id: 'l12', user: 'NishaSpark', text: 'First time joining this live!' },
  { id: 'l13', user: 'SamTech', text: 'Audio clear aa raha hai?' },
  { id: 'l14', user: 'Lavanya_89', text: 'Super excited for this announcement 🤩' },
  { id: 'l15', user: 'RohitGamer', text: 'Who else is watching from mobile?' },
];
