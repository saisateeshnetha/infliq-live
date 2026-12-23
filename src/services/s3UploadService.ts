/**
 * @module services/s3UploadService.ts
 * Presigned URL media upload service with progress tracking.
 */
import axios from 'axios';
import { API_ENDPOINTS } from '../api/endpoints';
import { httpClient } from '../lib/httpClient';

export interface PresignedUploadResponse {
  uploadUrl: string;
  publicUrl: string;
  key: string;
}

export async function requestS3PresignedUpload(
  fileName: string,
  contentType: string,
  folder = 'uploads'
): Promise<PresignedUploadResponse> {
  const { data } = await httpClient.post<PresignedUploadResponse>(
    API_ENDPOINTS.CREATION.PRESIGN_UPLOAD,
    { fileName, contentType, folder }
  );
  return data;
}

export async function uploadFileToS3(
  file: File,
  folder = 'uploads',
  onProgress?: (percent: number) => void
): Promise<{ key: string; publicUrl: string }> {
  const { uploadUrl, publicUrl, key } = await requestS3PresignedUpload(
    file.name,
    file.type || 'application/octet-stream',
    folder
  );

  await axios.put(uploadUrl, file, {
    headers: {
      'Content-Type': file.type || 'application/octet-stream',
    },
    onUploadProgress: (evt) => {
      if (evt.total && onProgress) {
        onProgress(Math.round((evt.loaded * 100) / evt.total));
      }
    },
  });

  return { key, publicUrl };
}
