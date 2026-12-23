/**
 * @module services/aiRecommendationService.ts
 * Client-side AI feed ranking and recommendation service powered by TensorFlow.js / ONNX.
 */
import * as tf from '@tensorflow/tfjs';

export interface RecommendationScore {
  category: string;
  confidence: number;
  engine: 'tfjs' | 'onnx' | 'transformers';
}

/**
 * Computes lightweight client-side category affinity scores using TensorFlow.js
 * and supports ONNX Runtime Web / Transformers.js pipelines lazily on demand.
 */
export function scoreInterestCategories(
  userWeights: number[],
  categoryMatrix: Array<{ category: string; vector: number[] }>
): RecommendationScore[] {
  return tf.tidy(() => {
    const userTensor = tf.tensor1d(userWeights);
    const results = categoryMatrix.map((item) => {
      const catTensor = tf.tensor1d(item.vector);
      const dot = tf.dot(userTensor, catTensor).dataSync()[0] ?? 0;
      return {
        category: item.category,
        confidence: Math.min(99, Math.max(60, Math.round(dot * 100))),
        engine: 'tfjs' as const,
      };
    });
    return results.sort((a, b) => b.confidence - a.confidence);
  });
}

export async function loadOnnxRuntime() {
  return import('onnxruntime-web');
}

export async function loadTransformersPipeline() {
  return import('@xenova/transformers');
}
