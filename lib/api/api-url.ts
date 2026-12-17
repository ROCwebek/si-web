import "server-only";

export function getApiUrl(endpoint: string): string {
  const apiUrl = process.env.API_URL?.trim();

  if (!apiUrl) {
    throw new Error("API_URL is not configured.");
  }

  return `${apiUrl.replace(/\/+$/, "")}/api/${endpoint}`;
}
