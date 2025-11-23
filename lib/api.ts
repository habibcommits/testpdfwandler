import axios from 'axios';

const apiClient = axios.create({
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

export const imageToPdf = async (files: File[]): Promise<Blob> => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('files', file);
  });

  const response = await apiClient.post('/api/image-to-pdf', formData, {
    responseType: 'blob',
  });

  return new Blob([response.data], { type: 'application/pdf' });
};

export const mergePdf = async (files: File[]): Promise<Blob> => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('files', file);
  });

  const response = await apiClient.post('/api/merge-pdf', formData, {
    responseType: 'blob',
  });

  return new Blob([response.data], { type: 'application/pdf' });
};

export const compressPdf = async (
  file: File,
  options: {
    dpi?: number;
    imageQuality?: number;
    colorMode?: string;
  } = {}
): Promise<Blob> => {
  const formData = new FormData();
  formData.append('file', file);

  const params = new URLSearchParams();
  if (options.dpi !== undefined) params.append('dpi', options.dpi.toString());
  if (options.imageQuality !== undefined) params.append('image_quality', options.imageQuality.toString());
  if (options.colorMode !== undefined) params.append('color_mode', options.colorMode);

  const response = await apiClient.post('/api/compress-pdf', formData, {
    params,
    responseType: 'blob',
  });

  return new Blob([response.data], { type: 'application/pdf' });
};

export default apiClient;
