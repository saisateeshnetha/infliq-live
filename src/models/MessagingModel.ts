/**
 * @module models/MessagingModel.ts
 * Domain models, seed fixtures, and constants for the Messaging module.
 */
import type { ChatThread, NotificationItem } from '../types';
import { MEDIA } from './MediaModel';

export const INITIAL_CHATS: ChatThread[] = [
  {
    id: 'ch1',
    name: 'Maria Lopez',
    preview: 'Liked your post ❤️',
    time: '30 min ago',
    avatar: MEDIA.avatars[0],
    online: false,
    statusDot: null,
    messages: [
      { id: 'm1', from: 'them', text: 'Hey! Loved the Great Nicobar Island photo series.', time: '10:12 AM' },
      { id: 'm2', from: 'me', text: 'Thank you so much Maria! Really appreciate it.', time: '10:14 AM' },
      { id: 'm3', from: 'them', text: 'Are you uploading the full travel cut to Vision soon?', time: '10:15 AM' },
    ],
  },
  {
    id: 'ch2',
    name: 'David Chen',
    preview: 'Shared your photo 📸',
    time: '2 h ago',
    avatar: MEDIA.avatars[1],
    online: false,
    statusDot: null,
    messages: [
      { id: 'm4', from: 'them', text: 'Just shared your alpine shot with our travel community!', time: '09:05 AM' },
      { id: 'm5', from: 'me', text: 'Awesome, thanks David!', time: '09:10 AM' },
    ],
  },
  {
    id: 'ch3',
    name: 'Alice Smith',
    preview: "Commented: 'Amazing!' 🌟",
    time: '15 min ago',
    avatar: MEDIA.avatars[2],
    online: true,
    statusDot: 'red',
    messages: [
      { id: 'm6', from: 'them', text: 'Quick question on the Figma layout tokens—sending the file over.', time: '11:30 AM' },
    ],
  },
  {
    id: 'ch4',
    name: 'James Brown',
    preview: 'Reacted 😆 to your status',
    time: '45 min ago',
    avatar: MEDIA.avatars[3],
    online: true,
    statusDot: 'green',
    messages: [{ id: 'm7', from: 'them', text: 'Haha that studio clip was gold!', time: '10:45 AM' }],
  },
  {
    id: 'ch5',
    name: 'Linda Green',
    preview: 'Sent you a friend request ✉️',
    time: '5 min ago',
    avatar: MEDIA.avatars[4],
    online: false,
    statusDot: null,
    messages: [{ id: 'm8', from: 'them', text: 'Hi John! Let’s connect on INFLIQ.', time: '11:50 AM' }],
  },
  {
    id: 'ch6',
    name: 'Tom Harris',
    preview: 'Reacted 😊 to your photo',
    time: '20 min ago',
    avatar: MEDIA.avatars[5],
    online: false,
    statusDot: null,
    messages: [{ id: 'm9', from: 'them', text: 'Great framing on that shot.', time: '11:20 AM' }],
  },
  {
    id: 'ch7',
    name: 'Emily Clark',
    preview: 'Mentioned you in a comment 💬',
    time: '3 h ago',
    avatar: MEDIA.rizwanaAvatar,
    online: true,
    statusDot: 'green',
    messages: [{ id: 'm10', from: 'them', text: 'Tagged you in the Design Thinking thread!', time: '08:30 AM' }],
  },
  {
    id: 'ch8',
    name: 'Michael Johnson',
    preview: 'Reacted 😍 to your video',
    time: '1 h ago',
    avatar: MEDIA.avatars[0],
    online: false,
    statusDot: null,
    messages: [{ id: 'm11', from: 'them', text: 'Clean transitions in that reel!', time: '10:25 AM' }],
  },
  {
    id: 'ch9',
    name: 'Chloe Taylor',
    preview: 'Subscribed to your channel 🔔',
    time: '10 min ago',
    avatar: MEDIA.avatars[6],
    online: false,
    statusDot: null,
    messages: [{ id: 'm12', from: 'them', text: 'Subscribed! Excited for your next Vision upload.', time: '11:40 AM' }],
  },
  {
    id: 'ch10',
    name: 'Oliver Wilson',
    preview: 'Started following you 🌐',
    time: '25 min ago',
    avatar: MEDIA.avatars[7],
    online: false,
    statusDot: null,
    messages: [{ id: 'm13', from: 'them', text: 'Followed you from Global Pulse — love the island series!', time: '11:25 AM' }],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', group: 'Today', name: 'Zander Hughes', time: '2h', text: 'wants to add you to friends', type: 'request', avatar: MEDIA.avatars[0], accepted: false },
  { id: 'n2', group: 'Today', name: 'Michel', time: '2h', text: 'wants to add you to friends', type: 'request', avatar: MEDIA.avatars[1], accepted: false },
  { id: 'n3', group: 'Today', name: 'Milky', time: '1h', text: 'has requested to follow you', type: 'request', avatar: MEDIA.avatars[2], accepted: true },
  { id: 'n4', group: 'Yesterday', name: 'Jasper Lee', time: '1d', text: 'Commented on your post', type: 'activity', avatar: MEDIA.avatars[3] },
  { id: 'n5', group: 'Yesterday', name: 'Liam Chen', time: '1d', text: 'Mentioned you in a comment', type: 'activity', avatar: MEDIA.avatars[4] },
  { id: 'n6', group: 'Yesterday', name: 'Maya Torres', time: '1d', text: 'Liked your photo', type: 'activity', avatar: MEDIA.avatars[5] },
  { id: 'n7', group: 'Yesterday', name: 'Sophie Kim', time: '1d', text: 'Shared your reel', type: 'activity', avatar: MEDIA.rizwanaAvatar },
];
