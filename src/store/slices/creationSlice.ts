/**
 * @module store/slices/creationSlice.ts
 * Redux Toolkit state slice and reducers for the creation module.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  AUDIO_TRACKS,
  INITIAL_LIVE_MESSAGES,
  NEW_POST_TYPES,
  STUDIO_FILTERS,
  STUDIO_MEDIA_GALLERY,
} from '../../models/CreationModel';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';
import type {
  AudioTrack,
  LiveMessage,
  PostTypeOption,
  StudioFilter,
  StudioMediaItem,
} from '../../types';

export interface CreationSliceState {
  postTypes: PostTypeOption[];
  filters: StudioFilter[];
  gallery: StudioMediaItem[];
  tracks: AudioTrack[];
  postKind: string;
  step: 'dropzone' | 'editor' | 'details';
  selectedMedia: StudioMediaItem;
  activeFilter: StudioFilter;
  brightness: number;
  contrast: number;
  overlayText: string;
  textColor: string;
  textAlign: 'left' | 'center' | 'right' | 'justify';
  selectedAudio: AudioTrack;
  caption: string;
  location: string;
  publishedBanner: boolean;
  liveMessages: LiveMessage[];
  liveInput: string;
  isMuted: boolean;
}

const initialState: CreationSliceState = {
  postTypes: NEW_POST_TYPES,
  filters: STUDIO_FILTERS,
  gallery: STUDIO_MEDIA_GALLERY,
  tracks: AUDIO_TRACKS,
  postKind: 'post',
  step: 'dropzone',
  selectedMedia: STUDIO_MEDIA_GALLERY[3],
  activeFilter: STUDIO_FILTERS[8],
  brightness: 100,
  contrast: 100,
  overlayText: 'Sample Text',
  textColor: '#ffffff',
  textAlign: 'center',
  selectedAudio: AUDIO_TRACKS[0],
  caption: '',
  location: '',
  publishedBanner: false,
  liveMessages: INITIAL_LIVE_MESSAGES,
  liveInput: '',
  isMuted: false,
};

const creationSlice = createSlice({
  name: 'creation',
  initialState,
  reducers: {
    setPostKind(state, action: PayloadAction<string>) {
      state.postKind = action.payload;
    },
    setCreationStep(state, action: PayloadAction<'dropzone' | 'editor' | 'details'>) {
      state.step = action.payload;
    },
    setSelectedMedia(state, action: PayloadAction<StudioMediaItem>) {
      state.selectedMedia = action.payload;
    },
    setActiveFilter(state, action: PayloadAction<StudioFilter>) {
      state.activeFilter = action.payload;
    },
    setBrightness(state, action: PayloadAction<number>) {
      state.brightness = action.payload;
    },
    setContrast(state, action: PayloadAction<number>) {
      state.contrast = action.payload;
    },
    setOverlayText(state, action: PayloadAction<string>) {
      state.overlayText = action.payload;
    },
    setTextColor(state, action: PayloadAction<string>) {
      state.textColor = action.payload;
    },
    setTextAlign(state, action: PayloadAction<'left' | 'center' | 'right' | 'justify'>) {
      state.textAlign = action.payload;
    },
    setSelectedAudio(state, action: PayloadAction<AudioTrack>) {
      state.selectedAudio = action.payload;
    },
    setCreationCaption(state, action: PayloadAction<string>) {
      state.caption = action.payload;
    },
    setCreationLocation(state, action: PayloadAction<string>) {
      state.location = action.payload;
    },
    setPublishedBanner(state, action: PayloadAction<boolean>) {
      state.publishedBanner = action.payload;
    },
    setLiveInput(state, action: PayloadAction<string>) {
      state.liveInput = action.payload;
    },
    addLiveMessage(state, action: PayloadAction<string | undefined>) {
      const text = (action.payload ?? state.liveInput).trim();
      if (!text) return;
      state.liveMessages.push({
        id: `l-${Date.now()}`,
        user: USER_PROFILE.name.replace(' ', ''),
        text,
      });
      state.liveInput = '';
    },
    toggleCreationMute(state) {
      state.isMuted = !state.isMuted;
    },
  },
});

export const {
  setPostKind,
  setCreationStep,
  setSelectedMedia,
  setActiveFilter,
  setBrightness,
  setContrast,
  setOverlayText,
  setTextColor,
  setTextAlign,
  setSelectedAudio,
  setCreationCaption,
  setCreationLocation,
  setPublishedBanner,
  setLiveInput,
  addLiveMessage,
  toggleCreationMute,
} = creationSlice.actions;

export default creationSlice.reducer;
