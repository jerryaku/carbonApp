const envBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const BASE_URL: string = envBaseUrl || "http://localhost:5000";
