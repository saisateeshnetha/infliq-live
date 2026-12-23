/**
 * @module store/zustandSessionStore.ts
 * Zustand auxiliary session store for real-time socket, LiveKit, filter engine, and AI state.
 */
import { create } from 'zustand';

interface AuxSessionState {
  activeSocketStatus: 'connected' | 'reconnecting' | 'idle';
  livekitRoomStatus: 'ready' | 'connected' | 'muted';
  activeFilterEngine: 'css' | 'fabric' | 'konva' | 'pixi';
  aiEngineReady: boolean;
  aiTopCategory: string;
  setActiveSocketStatus: (status: 'connected' | 'reconnecting' | 'idle') => void;
  setLivekitRoomStatus: (status: 'ready' | 'connected' | 'muted') => void;
  setActiveFilterEngine: (engine: 'css' | 'fabric' | 'konva' | 'pixi') => void;
  setAiRecommendation: (ready: boolean, topCategory: string) => void;
}

export const useAuxSessionStore = create<AuxSessionState>((set) => ({
  activeSocketStatus: 'connected',
  livekitRoomStatus: 'ready',
  activeFilterEngine: 'css',
  aiEngineReady: false,
  aiTopCategory: 'Travel',
  setActiveSocketStatus: (activeSocketStatus) => set({ activeSocketStatus }),
  setLivekitRoomStatus: (livekitRoomStatus) => set({ livekitRoomStatus }),
  setActiveFilterEngine: (activeFilterEngine) => set({ activeFilterEngine }),
  setAiRecommendation: (aiEngineReady, aiTopCategory) => set({ aiEngineReady, aiTopCategory }),
}));
