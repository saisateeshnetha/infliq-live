/**
 * @module services/s3UploadService.ts
 * Presigned URL media upload service aligned with /api/media/presign and /api/media/{mediaId}/complete.
 */
import axios from 'axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { httpClient } from '../lib/httpClient';

export interface PresignedUploadResponse {
  success?: boolean;
  mediaId?: string;
  uploadUrl: string;
  publicUrl?: string;
  cdnUrl?: string;
  key?: string;
}

export async function requestS3PresignedUpload(
  kind: 'image' | 'video',
  mimeType: string,
  sizeBytes: number
): Promise<PresignedUploadResponse> {
  const { data } = await httpClient.post<PresignedUploadResponse>(
    API_ENDPOINTS.MEDIA.PRESIGN,
    { kind, mimeType, sizeBytes }
  );
  return data;
}

export async function completeMediaUpload(mediaId: string): Promise<{
  success?: boolean;
  mediaId?: string;
  status?: string;
  url?: string;
}> {
  const { data } = await httpClient.post(API_ENDPOINTS.MEDIA.COMPLETE(mediaId));
  return data;
}

export async function uploadFileToS3(
  file: File,
  onProgress?: (percent: number) => void
): Promise<{ mediaId?: string; key?: string; publicUrl: string }> {
  const kind: 'image' | 'video' = file.type.startsWith('video/') ? 'video' : 'image';
  const presigned = await requestS3PresignedUpload(
    kind,
    file.type || (kind === 'video' ? 'video/mp4' : 'image/jpeg'),
    file.size || 1024
  );

  await axios.put(presigned.uploadUrl, file, {
    headers: {
      'Content-Type': file.type || 'application/octet-stream',
    },
    onUploadProgress: (evt) => {
      if (evt.total && onProgress) {
        onProgress(Math.round((evt.loaded * 100) / evt.total));
      }
    },
  });

  if (presigned.mediaId) {
    await completeMediaUpload(presigned.mediaId);
  }

  return {
    mediaId: presigned.mediaId,
    key: presigned.key,
    publicUrl: presigned.cdnUrl || presigned.publicUrl || presigned.uploadUrl.split('?')[0],
  };
}
