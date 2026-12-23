import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: (id: string) => {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/') || id.includes('node_modules/react-router-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/@reduxjs') || id.includes('node_modules/react-redux') || id.includes('node_modules/zustand')) {
            return 'vendor-state';
          }
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/lucide-react')) {
            return 'vendor-ui';
          }
          if (id.includes('node_modules/@tensorflow') || id.includes('node_modules/onnxruntime-web') || id.includes('node_modules/@xenova')) {
            return 'vendor-ai';
          }
          if (id.includes('node_modules/video.js') || id.includes('node_modules/hls.js') || id.includes('node_modules/react-player') || id.includes('node_modules/@ffmpeg')) {
            return 'vendor-media';
          }
          if (id.includes('node_modules/livekit-client') || id.includes('node_modules/@livekit') || id.includes('node_modules/socket.io-client') || id.includes('node_modules/stream-chat')) {
            return 'vendor-realtime';
          }
          if (id.includes('node_modules/firebase')) {
            return 'vendor-firebase';
          }
          if (id.includes('node_modules/fabric') || id.includes('node_modules/konva') || id.includes('node_modules/react-konva') || id.includes('node_modules/pixi.js') || id.includes('node_modules/@pixi')) {
            return 'vendor-canvas';
          }
          if (id.includes('node_modules/@react-google-maps')) {
            return 'vendor-maps';
          }
          if (id.includes('node_modules/@sentry')) {
            return 'vendor-sentry';
          }
          if (id.includes('node_modules/@tanstack') || id.includes('node_modules/axios')) {
            return 'vendor-query';
          }
          if (id.includes('node_modules/i18next') || id.includes('node_modules/date-fns')) {
            return 'vendor-i18n';
          }
          if (id.includes('node_modules/react-hook-form') || id.includes('node_modules/zod')) {
            return 'vendor-forms';
          }
          if (id.includes('node_modules/emoji-picker-react')) {
            return 'vendor-emoji';
          }
          return undefined;
        },
      },
    },
  },
});
