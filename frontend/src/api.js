export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Crect width='140' height='140' fill='%23eeeeee'/%3E%3C/svg%3E";

export function getImageSrc(url) {
  if (!url || !url.trim()) {
    return PLACEHOLDER_IMAGE;
  }
  if (url.startsWith('http')) {
    return url;
  }
  if (url.includes('/images/')) {
    const cleanUrl = url.startsWith('/') ? url.substring(1) : url;
    return `${API_BASE_URL}/${cleanUrl}`;
  }
  return `${API_BASE_URL}/images/${url}`;
}
