const envBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const BASE_URL: string = envBaseUrl || "https://carbon-server-seven.vercel.app";
