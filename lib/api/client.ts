import "server-only";

type ApiOptions = {
  method?: "GET" | "POST" | "DELETE";
  accessToken?: string;
  // Sent as JSON
  body?: unknown;
};

// Uncached fetch against si-backend, for callers that handle some statuses themselves
export async function apiFetch(
  endpoint: string,
  { method = "GET", accessToken, body }: ApiOptions = {},
): Promise<Response> {
  const apiUrl = process.env.API_URL?.trim();

  if (!apiUrl) {
    throw new Error("API_URL is not configured.");
  }

  return fetch(`${apiUrl.replace(/\/+$/, "")}/api/${endpoint}`, {
    method,
    headers: {
      ...(body !== undefined && { "Content-Type": "application/json" }),
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
}

// Throws on every error status
export async function apiRequest(
  endpoint: string,
  options?: ApiOptions,
): Promise<Response> {
  const response = await apiFetch(endpoint, options);

  if (!response.ok) {
    throw new Error(
      `${options?.method ?? "GET"} ${endpoint} failed (HTTP ${response.status}).`,
    );
  }

  return response;
}
