/**
 * @module services/filterEngineService.ts
 * Image and canvas filter pipeline integrating Fabric, Konva, and PixiJS engines.
 */
import { Application as PixiReactApplication } from '@pixi/react';

export { PixiReactApplication };

export async function createFabricFilterCanvas(canvasEl: HTMLCanvasElement) {
  const { Canvas } = await import('fabric');
  return new Canvas(canvasEl);
}

export async function createKonvaStageMeta(width: number, height: number) {
  const Konva = (await import('konva')).default;
  return { version: Konva.version, width, height };
}

export async function initPixiFilterRenderer() {
  const { Application } = await import('pixi.js');
  return new Application();
}
