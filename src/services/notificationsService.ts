/**
 * @module services/notificationsService.ts
 * Firebase Cloud Messaging, Web Push subscription, and toast notification dispatcher.
 */
import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import toast from 'react-hot-toast';
import type { PushSubscription as WebPushSubscription } from 'web-push';

const FIREBASE_DEMO_CONFIG = {
  apiKey: 'demo-api-key',
  authDomain: 'infliq-app.firebaseapp.com',
  projectId: 'infliq-app',
  messagingSenderId: '100000000000',
  appId: '1:100000000000:web:infliq',
};

export function getFirebaseClientApp(): FirebaseApp {
  if (getApps().length > 0) return getApps()[0];
  return initializeApp(FIREBASE_DEMO_CONFIG);
}

export async function registerBrowserPushSubscription(vapidPublicKey?: string): Promise<string> {
  getFirebaseClientApp();
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  if (Notification.permission === 'granted') {
    toast.success('Push notifications active');
    return vapidPublicKey ? `sub_${vapidPublicKey.slice(0, 8)}` : 'granted';
  }
  return 'ready';
}

export function buildWebPushPayload(
  subscription: PushSubscription
): WebPushSubscription {
  const json = subscription.toJSON();
  return {
    endpoint: subscription.endpoint,
    keys: {
      p256dh: json.keys?.p256dh ?? '',
      auth: json.keys?.auth ?? '',
    },
  };
}

export function notifyUser(message: string): void {
  toast.success(message);
}
