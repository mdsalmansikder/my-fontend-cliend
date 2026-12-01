import axios, { AxiosError, type AxiosRequestConfig } from "axios";

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NODE_ENV === "development"
      ? "http://localhost:5000"
      : "https://my-backend-server-lilac.vercel.app")
  ).replace(/\/+$/, "");

export class ApiClientError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
  }
}

let cachedToken: string | null = null;
let tokenPromise: Promise<string | null> | null = null;

export function clearBackendTokenCache() {
  cachedToken = null;
  tokenPromise = null;
}

export async function getBackendToken(forceRefresh = false): Promise<string | null> {
  if (cachedToken && !forceRefresh) {
    return cachedToken;
  }

  if (tokenPromise && !forceRefresh) {
    return tokenPromise;
  }

  tokenPromise = (async () => {
    try {
      const res = await fetch("/api/backend-token", {
        method: "POST",
        credentials: "include",
        cache: "no-store",
      });

      const json = await res.json().catch(() => null);

      if (!res.ok) {
        cachedToken = null;
        if (res.status === 401) {
          return null;
        }

        throw new ApiClientError(
          json?.message || "Unable to exchange your session for an API token.",
          res.status,
          res.status >= 500 ? "SERVER_ERROR" : "AUTH_TOKEN_ERROR"
        );
      }

      const token = json?.data?.token;
      if (typeof token !== "string" || token.length === 0) {
        throw new ApiClientError(
          "The authentication server returned an invalid token response.",
          502,
          "INVALID_AUTH_RESPONSE"
        );
      }

      cachedToken = token;
      return cachedToken;
    } catch (error) {
      cachedToken = null;
      if (error instanceof ApiClientError) {
        throw error;
      }

      throw new ApiClientError(
        "Unable to reach the authentication server. Please try again.",
        0,
        "NETWORK_ERROR"
      );
    } finally {
      tokenPromise = null;
    }
  })();

  return tokenPromise;
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

function normalizeAxiosError(error: unknown): ApiClientError {
  if (error instanceof ApiClientError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    const axiosErr = error as AxiosError<{ message?: string; error?: string }>;

    if (!axiosErr.response) {
      return new ApiClientError(
        "Unable to connect to the server. Please check your internet connection or try again.",
        0,
        "NETWORK_ERROR"
      );
    }

    const status = axiosErr.response.status;
    const serverMessage =
      axiosErr.response.data?.message || axiosErr.response.data?.error;

    switch (status) {
      case 401:
        clearBackendTokenCache();
        return new ApiClientError(
          serverMessage || "Your session has expired. Please sign in again.",
          401,
          "UNAUTHORIZED"
        );
      case 403:
        return new ApiClientError(
          serverMessage || "You do not have permission to perform this action.",
          403,
          "FORBIDDEN"
        );
      case 404:
        return new ApiClientError(
          serverMessage || "The requested resource was not found.",
          404,
          "NOT_FOUND"
        );
      case 409:
        return new ApiClientError(
          serverMessage || "This action conflicts with existing data.",
          409,
          "CONFLICT"
        );
      case 429:
        return new ApiClientError(
          "Too many requests. Please wait a moment and try again.",
          429,
          "RATE_LIMITED"
        );
      default:
        if (status >= 500) {
          return new ApiClientError(
            serverMessage || "A server error occurred. Please try again shortly.",
            status,
            "SERVER_ERROR"
          );
        }
        return new ApiClientError(
          serverMessage || "Request failed. Please check your input.",
          status,
          "BAD_REQUEST"
        );
    }
  }

  return new ApiClientError(
    error instanceof Error ? error.message : "An unexpected error occurred",
    500,
    "UNKNOWN_ERROR"
  );
}

export async function publicRequest<T>(
  config: AxiosRequestConfig
): Promise<T> {
  try {
    const response = await apiClient.request<T>(config);
    return response.data;
  } catch (error) {
    throw normalizeAxiosError(error);
  }
}

export async function protectedRequest<T>(
  config: AxiosRequestConfig
): Promise<T> {
  try {
    const token = await getBackendToken();
    if (!token) {
      throw new ApiClientError(
        "Please sign in to continue.",
        401,
        "UNAUTHORIZED"
      );
    }

    const response = await apiClient.request<T>({
      ...config,
      headers: {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const freshToken = await getBackendToken(true);
      if (freshToken) {
        try {
          const retryResponse = await apiClient.request<T>({
            ...config,
            headers: {
              ...config.headers,
              Authorization: `Bearer ${freshToken}`,
            },
          });
          return retryResponse.data;
        } catch (retryError) {
          throw normalizeAxiosError(retryError);
        }
      }
    }
    throw normalizeAxiosError(error);
  }
}
