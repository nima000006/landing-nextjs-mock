import { cookies } from "next/headers";
import { ApiError } from "@/types/http";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";
const SERVER_API_URL = process.env.SERVER_API_URL || BASE_URL;

export type ServerRequestConfig = RequestInit & {
  params?: Record<string, string | number | boolean | undefined>;
  timeout?: number;
  includeCredentials?: boolean;
  tags?: string[];
  revalidate?: number | false;
};

/**
 * Build URL with query parameters
 */
function buildServerUrl(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>
): string {
  let url = endpoint.startsWith("http") ? endpoint : `${SERVER_API_URL}${endpoint}`;

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      const separator = url.includes("?") ? "&" : "?";
      url += `${separator}${queryString}`;
    }
  }

  return url;
}

/**
 * Get authentication token from cookies or headers
 */
async function getAuthToken(): Promise<string | undefined> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth-token")?.value;
    return token;
  } catch {
    return undefined;
  }
}

/**
 * Core server-side HTTP request function with Next.js cache support
 */
async function serverRequest<T>(
  endpoint: string,
  config: ServerRequestConfig = {}
): Promise<T> {
  const {
    params,
    timeout = 30000,
    includeCredentials = true,
    tags = [],
    revalidate,
    ...init
  } = config;

  const url = buildServerUrl(endpoint, params);

  // Build headers with authentication
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...init.headers,
  };

  // Add authentication token if available
  if (includeCredentials) {
    const token = await getAuthToken();
    if (token) {
      (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
    }
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  // Setup Next.js cache options
  const fetchOptions: RequestInit = {
    ...init,
    headers,
    signal: controller.signal,
  };

  // Apply Next.js cache tags and revalidation
  if (tags.length > 0 || revalidate !== undefined) {
    fetchOptions.next = {
      tags: tags.length > 0 ? tags : undefined,
      revalidate: revalidate,
    };
  }

  try {
    const response = await fetch(url, fetchOptions);

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const apiError: ApiError = {
        message: errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        status: response.status,
        code: errorData.code,
        errors: errorData.errors,
      };

      // Log server-side errors for debugging
      if (process.env.NODE_ENV === "development") {
        console.error(`[Server HTTP Error] ${init.method || "GET"} ${url}:`, apiError);
      }

      throw apiError;
    }

    // Handle empty responses (e.g. 204 No Content)
    if (response.status === 204) {
      return {} as T;
    }

    const data = await response.json();

    return data;
  } catch (error: any) {
    clearTimeout(timeoutId);

    if (error.name === "AbortError") {
      const timeoutError: ApiError = {
        message: "Server request timed out",
        status: 408,
        code: "SERVER_TIMEOUT",
      };

      if (process.env.NODE_ENV === "development") {
        console.error(`[Server HTTP Timeout] ${init.method || "GET"} ${url}`);
      }

      throw timeoutError;
    }

    // Re-throw if it's already an ApiError
    if ((error as ApiError).message && (error as ApiError).status) {
      throw error;
    }

    // Wrap unknown errors
    const unknownError: ApiError = {
      message: error instanceof Error ? error.message : "Server network error",
      status: 500,
      code: "SERVER_ERROR",
    };

    if (process.env.NODE_ENV === "development") {
      console.error(`[Server HTTP Error] ${init.method || "GET"} ${url}:`, unknownError);
    }

    throw unknownError;
  }
}

/**
 * Server-side HTTP GET request with Next.js caching
 * @param endpoint - API endpoint
 * @param config - Request configuration including cache tags and revalidation
 * @example
 * // Cache for 1 hour with tags
 * const posts = await serverGet('/posts', { tags: ['posts'], revalidate: apiCacheRevalidateSeconds });
 *
 * // On-demand revalidation (cache indefinitely)
 * const user = await serverGet('/user', { tags: ['user-profile'] });
 *
 * // No cache (always fresh)
 * const stats = await serverGet('/stats', { cache: 'no-store' });
 */
export function serverGet<T>(endpoint: string, config?: ServerRequestConfig): Promise<T> {
  return serverRequest<T>(endpoint, { ...config, method: "GET" });
}

/**
 * Server-side HTTP POST request
 */
export function serverPost<T>(
  endpoint: string,
  body: unknown,
  config?: ServerRequestConfig
): Promise<T> {
  return serverRequest<T>(endpoint, {
    ...config,
    method: "POST",
    body: JSON.stringify(body),
  });
}

/**
 * Server-side HTTP PUT request
 */
export function serverPut<T>(
  endpoint: string,
  body: unknown,
  config?: ServerRequestConfig
): Promise<T> {
  return serverRequest<T>(endpoint, {
    ...config,
    method: "PUT",
    body: JSON.stringify(body),
  });
}

/**
 * Server-side HTTP DELETE request
 */
export function serverDelete<T>(
  endpoint: string,
  config?: ServerRequestConfig
): Promise<T> {
  return serverRequest<T>(endpoint, { ...config, method: "DELETE" });
}

/**
 * Server-side HTTP PATCH request
 */
export function serverPatch<T>(
  endpoint: string,
  body: unknown,
  config?: ServerRequestConfig
): Promise<T> {
  return serverRequest<T>(endpoint, {
    ...config,
    method: "PATCH",
    body: JSON.stringify(body),
  });
}
