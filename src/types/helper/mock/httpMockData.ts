/** Mock shared HTTP types used by landing services/actions. */
import type { ActionResult, ApiError, PaginatedResponse } from "@/types/http";

export const API_ERROR_MOCK: ApiError = {
  message: "نمونه خطا",
  status: 500,
  code: "MOCK_ERROR",
  errors: {
    field: ["مقدار نامعتبر است"],
  },
};

export const PAGINATED_RESPONSE_STRING_MOCK: PaginatedResponse<string> = {
  data: ["item-1", "item-2"],
  meta: {
    total: 2,
    page: 1,
    limit: 10,
    totalPages: 1,
  },
};

export const ACTION_RESULT_SUCCESS_MOCK: ActionResult<{
  downloadUrl: string;
  filename: string;
  version?: string;
  size?: string;
}> = {
  isSuccess: true,
  data: {
    downloadUrl: "https://example.com/app.apk",
    filename: "app.apk",
    version: "2.0.0",
    size: "42MB",
  },
};

export const ACTION_RESULT_ERROR_MOCK: ActionResult<never> = {
  isSuccess: false,
  error: {
    message: "Failed to get download URL",
    status: 500,
    code: "DOWNLOAD_ERROR",
  },
};
