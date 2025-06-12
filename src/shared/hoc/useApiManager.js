// src/shared/api/api-manager.js

import axiosInstance from "@/services/axios-instance";

export default async function ApiManager({
  method = 'get',
  path = '',
  params = {},
  headers = {},
  responseType = 'json',
  onUploadProgress = null,
}) {
  // Ensure path starts with slash
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  const config = {
    headers,
    responseType,
    ...(method.toLowerCase() === 'get' ? { params } : { data: params }),
    onUploadProgress: onUploadProgress
      ? (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onUploadProgress(percentCompleted);
      }
      : undefined,
  };

  return axiosInstance({
    method: method.toLowerCase(),
    url: normalizedPath,
    ...config,
  });
}