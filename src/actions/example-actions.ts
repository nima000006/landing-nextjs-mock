"use server";

import { Post } from "@/services/example-service";
import { serverPost, serverDelete } from "@/services/http-server";
import { ActionResult } from "@/types/http";
import { revalidateCacheTag, revalidateCombined } from "./cache-revalidation";

/**
 * Example Server Action: Create a new post
 * Uses server-side HTTP client and cache revalidation
 */
export async function createPostAction(
  data: Omit<Post, "id">
): Promise<ActionResult<Post>> {
  try {
    const newPost = await serverPost<Post>("/posts", data);

    // Revalidate cache using tags
    await revalidateCacheTag("posts");

    return {
      isSuccess: true,
      data: newPost,
    };
  } catch (error: any) {
    return {
      isSuccess: false,
      error: {
        message: error.message || "Failed to create post",
        status: error.status,
        code: error.code,
      },
    };
  }
}

/**
 * Example Server Action: Delete a post
 * Demonstrates combined cache revalidation
 */
export async function deletePostAction(id: number): Promise<ActionResult<void>> {
  try {
    await serverDelete(`/posts/${id}`);

    // Revalidate multiple resources
    await revalidateCombined({
      tags: ["posts", "post-list"],
      paths: ["/posts", "/"],
    });

    return {
      isSuccess: true,
      data: undefined,
    };
  } catch (error: any) {
    return {
      isSuccess: false,
      error: {
        message: error.message || "Failed to delete post",
        status: error.status,
        code: error.code,
      },
    };
  }
}
