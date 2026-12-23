/**
 * @module services/mediaService.ts
 * Client-side media transcoding, cropping, and thumbnail extraction service.
 */
import Hls from 'hls.js';

export function attachHlsStream(video: HTMLVideoElement, src: string): () => void {
  if (Hls.isSupported() && src.endsWith('.m3u8')) {
    const hls = new Hls({ enableWorker: true });
    hls.loadSource(src);
    hls.attachMedia(video);
    return () => hls.destroy();
  }
  if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = src;
  }
  return () => {};
}

export async function initVideoJsPlayer(el: HTMLElement): Promise<() => void> {
  const mod = await import('video.js');
  const videojs = mod.default as unknown as (
    target: HTMLElement,
    options: Record<string, unknown>
  ) => { dispose?: () => void };
  const player = videojs(el, { controls: true, fluid: true });
  return () => player.dispose?.();
}

export async function prepareFFmpegProcessor() {
  const { FFmpeg } = await import('@ffmpeg/ffmpeg');
  const ffmpeg = new FFmpeg();
  return ffmpeg;
}
