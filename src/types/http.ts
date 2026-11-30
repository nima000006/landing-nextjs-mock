export type ActionResult<T> =
  | { isSuccess: true; data: T }
  | { isSuccess: false; error: { message: string; status?: number; code?: string } };

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
