import { ApiError } from "@/types/http";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

export type RequestConfig = RequestInit & {
  params?: Record<string, string | number | boolean | undefined>;
  timeout?: number;
};

type RequestInterceptor = (
  config: RequestConfig
) => RequestConfig | Promise<RequestConfig>;
type ResponseInterceptor = <T>(response: Response, data: T) => T | Promise<T>;
type ErrorInterceptor = (error: ApiError) => ApiError | Promise<ApiError>;

// Interceptor storage
const requestInterceptors: RequestInterceptor[] = [];
const responseInterceptors: ResponseInterceptor[] = [];
const errorInterceptors: ErrorInterceptor[] = [];

/**
 * Add a request interceptor to modify requests before they are sent
 * @example
 * addRequestInterceptor(async (config) => {
 *   const token = await getAuthToken();
 *   return {
 *     ...config,
 *     headers: { ...config.headers, Authorization: `Bearer ${token}` }
 *   };
 * });
 */
export function addRequestInterceptor(interceptor: RequestInterceptor): () => void {
  requestInterceptors.push(interceptor);
  return () => {
    const index = requestInterceptors.indexOf(interceptor);
    if (index > -1) requestInterceptors.splice(index, 1);
  };
}

/**
 * Add a response interceptor to process successful responses
 * @example
 * addResponseInterceptor((response, data) => {
 *   console.log('Response received:', response.status);
 *   return data;
 * });
 */
export function addResponseInterceptor(interceptor: ResponseInterceptor): () => void {
  responseInterceptors.push(interceptor);
  return () => {
    const index = responseInterceptors.indexOf(interceptor);
    if (index > -1) responseInterceptors.splice(index, 1);
  };
}

/**
 * Add an error interceptor to handle errors globally
 * @example
 * addErrorInterceptor((error) => {
 *   if (error.status === 401) {
 *     // Redirect to login
 *   }
 *   return error;
 * });
 */
export function addErrorInterceptor(interceptor: ErrorInterceptor): () => void {
  errorInterceptors.push(interceptor);
  return () => {
    const index = errorInterceptors.indexOf(interceptor);
    if (index > -1) errorInterceptors.splice(index, 1);
  };
}

/**
 * Build URL with query parameters
 */
function buildUrl(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>
): string {
  let url = endpoint.startsWith("http") ? endpoint : `${BASE_URL}${endpoint}`;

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
 * Core HTTP request function
 */
async function request<T>(endpoint: string, config: RequestConfig = {}): Promise<T> {
  let modifiedConfig = { ...config };
  const { params, timeout = 10000, ...init } = modifiedConfig;

  // Apply request interceptors
  for (const interceptor of requestInterceptors) {
    modifiedConfig = await interceptor(modifiedConfig);
  }

  const url = buildUrl(endpoint, params);

  const headers = {
    "Content-Type": "application/json",
    ...modifiedConfig.headers,
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...init,
      headers,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      let apiError: ApiError = {
        message: errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        status: response.status,
        code: errorData.code,
        errors: errorData.errors,
      };

      // Apply error interceptors
      for (const interceptor of errorInterceptors) {
        apiError = await interceptor(apiError);
      }

      throw apiError;
    }

    // Handle empty responses (e.g. 204 No Content)
    if (response.status === 204) {
      return {} as T;
    }

    let data = await response.json();

    // Apply response interceptors
    for (const interceptor of responseInterceptors) {
      data = await interceptor(response, data);
    }

    return data;
  } catch (error: any) {
    clearTimeout(timeoutId);

    if (error.name === "AbortError") {
      const timeoutError: ApiError = {
        message: "Request timed out",
        status: 408,
        code: "TIMEOUT",
      };

      for (const interceptor of errorInterceptors) {
        await interceptor(timeoutError);
      }

      throw timeoutError;
    }

    // Re-throw if it's already an ApiError
    if ((error as ApiError).message && (error as ApiError).status) {
      throw error;
    }

    // Wrap unknown errors
    const unknownError: ApiError = {
      message: error instanceof Error ? error.message : "Network error",
      status: 500,
      code: "UNKNOWN_ERROR",
    };

    for (const interceptor of errorInterceptors) {
      await interceptor(unknownError);
    }

    throw unknownError;
  }
}

/**
 * HTTP GET request
 */
export function httpGet<T>(endpoint: string, config?: RequestConfig): Promise<T> {
  return request<T>(endpoint, { ...config, method: "GET" });
}

/**
 * HTTP POST request
 */
export function httpPost<T>(
  endpoint: string,
  body: unknown,
  config?: RequestConfig
): Promise<T> {
  return request<T>(endpoint, {
    ...config,
    method: "POST",
    body: JSON.stringify(body),
  });
}

/**
 * HTTP PUT request
 */
export function httpPut<T>(
  endpoint: string,
  body: unknown,
  config?: RequestConfig
): Promise<T> {
  return request<T>(endpoint, {
    ...config,
    method: "PUT",
    body: JSON.stringify(body),
  });
}

/**
 * HTTP DELETE request
 */
export function httpDelete<T>(endpoint: string, config?: RequestConfig): Promise<T> {
  return request<T>(endpoint, { ...config, method: "DELETE" });
}

/**
 * HTTP PATCH request
 */
export function httpPatch<T>(
  endpoint: string,
  body: unknown,
  config?: RequestConfig
): Promise<T> {
  return request<T>(endpoint, {
    ...config,
    method: "PATCH",
    body: JSON.stringify(body),
  });
}

/**
 * Legacy class-based API (for backward compatibility)
 * @deprecated Use functional exports instead
 */
export class HttpClient {
  static get = httpGet;
  static post = httpPost;
  static put = httpPut;
  static delete = httpDelete;
  static patch = httpPatch;
}
