# Network Layer Guide

This project uses a robust network layer designed for Next.js, combining Server Actions for mutations and React Query for data fetching.

## Structure

- `src/services/http-client.ts`: Core HTTP client wrapper around `fetch`. Handles timeouts, error normalization, and default headers.
- `src/types/http.ts`: Common types for API responses (`ActionResult`, `ApiError`, `PaginatedResponse`).
- `src/hooks/use-server-action.ts`: Custom hook to easily consume Server Actions in Client Components with loading states and toast notifications.
- `src/services/`: Directory for domain-specific services (e.g., `post-service.ts`, `user-service.ts`).
- `src/actions/`: Directory for Server Actions.

## Usage

### 1. Define a Service

Create a service file in `src/services/` to define your API endpoints.

```typescript
// src/services/post-service.ts
import { HttpClient } from "./http-client";
import { Post } from "@/types/post";

export const postService = {
  getAll: () => HttpClient.get<Post[]>("/posts"),
  create: (data: CreatePostDto) => HttpClient.post<Post>("/posts", data),
};
```

### 2. Fetching Data (Client Side)

Use React Query with the service.

```tsx
"use client";
import { useQuery } from "@tanstack/react-query";
import { postService } from "@/services/post-service";

export default function PostList() {
  const { data, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: postService.getAll,
  });

  if (isLoading) return <div>Loading...</div>;

  return <ul>{data?.map((post) => <li key={post.id}>{post.title}</li>)}</ul>;
}
```

### 3. Server Actions (Mutations)

Create a Server Action in `src/actions/`.

```typescript
// src/actions/post-actions.ts
"use server";

import { postService } from "@/services/post-service";
import { ActionResult } from "@/types/http";
import { revalidatePath } from "next/cache";

export async function createPostAction(data: CreatePostDto): Promise<ActionResult<Post>> {
  try {
    const newPost = await postService.create(data);
    revalidatePath("/posts");
    return { isSuccess: true, data: newPost };
  } catch (error: any) {
    return {
      isSuccess: false,
      error: { message: error.message || "Failed" },
    };
  }
}
```

### 4. Using Server Actions in Components

Use the `useServerAction` hook.

```tsx
"use client";
import { useServerAction } from "@/hooks/use-server-action";
import { createPostAction } from "@/actions/post-actions";

export default function CreatePostForm() {
  const { execute, isPending } = useServerAction(createPostAction, {
    onSuccess: () => {
      // Redirect or close modal
    },
  });

  const handleSubmit = async (formData: FormData) => {
    await execute({ title: formData.get("title") as string });
  };

  return (
    <form action={handleSubmit}>
      <button disabled={isPending}>Create Post</button>
    </form>
  );
}
```
