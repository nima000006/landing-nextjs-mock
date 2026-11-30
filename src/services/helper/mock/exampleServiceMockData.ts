/** Mock example service entities (`postService` / Post). */
import type { Post } from "@/services/example-service";
import type { PaginatedResponse } from "@/types/http";

export const POST_MOCK: Post = {
  id: 1,
  title: "نمونه عنوان پست",
  body: "نمونه متن پست برای توسعه محلی.",
  userId: 1,
};

export const POST_LIST_MOCK: Post[] = [
  POST_MOCK,
  {
    id: 2,
    title: "نمونه عنوان پست ۲",
    body: "متن نمونه دوم.",
    userId: 1,
  },
];

export const POST_PAGINATED_MOCK: PaginatedResponse<Post> = {
  data: POST_LIST_MOCK,
  meta: {
    total: 2,
    page: 1,
    limit: 10,
    totalPages: 1,
  },
};
