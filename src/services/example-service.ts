import { httpGet, httpPost, httpPut, httpDelete } from "./http-client";
import { PaginatedResponse } from "@/types/http";

// Define types for your entities
export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export const postService = {
  // Using functional API
  getAll: () => httpGet<Post[]>("/posts"),
  getById: (id: number) => httpGet<Post>(`/posts/${id}`),
  create: (data: Omit<Post, "id">) => httpPost<Post>("/posts", data),
  update: (id: number, data: Partial<Post>) => httpPut<Post>(`/posts/${id}`, data),
  delete: (id: number) => httpDelete<void>(`/posts/${id}`),

  // Example with pagination
  getPaginated: (page: number, limit: number) =>
    httpGet<PaginatedResponse<Post>>("/posts", {
      params: { _page: page, _limit: limit },
    }),
};
