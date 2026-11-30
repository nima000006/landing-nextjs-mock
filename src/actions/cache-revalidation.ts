"use server";

import { revalidatePath, revalidateTag } from "next/cache";

/**
 * Server Action: Revalidate a specific cache tag
 * This allows client components to trigger server-side cache revalidation
 *
 * @param tag - The cache tag to revalidate
 * @param profile - The cache life profile (default: "default" for stale-while-revalidate behavior)
 * @returns Promise<{ success: boolean; error?: string }>
 *
 * @example
 * ```tsx
 * // In a client component:
 * import { revalidateCacheTag } from "@/actions/cache-revalidation";
 *
 * const handleRefresh = async () => {
 *   await revalidateCacheTag("posts");
 * };
 * ```
 */
export async function revalidateCacheTag(
  tag: string,
  profile: string = "default"
): Promise<{ success: boolean; error?: string }> {
  try {
    revalidateTag(tag, profile);
    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`Failed to revalidate tag: ${tag}`, error);
    return {
      success: false,
      error: `Cache revalidation failed for tag: ${tag} - ${message}`,
    };
  }
}

/**
 * Server Action: Revalidate multiple cache tags at once
 * Useful when an action affects multiple cached resources
 *
 * @param tags - Array of cache tags to revalidate
 * @param profile - The cache life profile (default: "default" for stale-while-revalidate behavior)
 * @returns Promise<{ success: boolean; error?: string }>
 *
 * @example
 * ```tsx
 * await revalidateMultipleTags(["posts", "user-profile", "comments"]);
 * ```
 */
export async function revalidateMultipleTags(
  tags: string[],
  profile: string = "default"
): Promise<{ success: boolean; error?: string }> {
  try {
    tags.forEach((tag) => revalidateTag(tag, profile));
    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`Failed to revalidate tags: ${tags.join(", ")}`, error);
    return {
      success: false,
      error: `Cache revalidation failed for tags: ${tags.join(", ")} - ${message}`,
    };
  }
}

/**
 * Server Action: Revalidate a specific path
 * Use when you need to revalidate an entire route instead of just tagged data
 *
 * @param path - The path to revalidate (e.g., "/", "/posts", "/profile")
 * @param type - Optional: "page" (default) or "layout"
 * @returns Promise<{ success: boolean; error?: string }>
 *
 * @example
 * ```tsx
 * await revalidateCachePath("/posts");
 * await revalidateCachePath("/dashboard", "layout");
 * ```
 */
export async function revalidateCachePath(
  path: string,
  type?: "page" | "layout"
): Promise<{ success: boolean; error?: string }> {
  try {
    revalidatePath(path, type);
    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`Failed to revalidate path: ${path}`, error);
    return {
      success: false,
      error: `Cache revalidation failed for path: ${path} - ${message}`,
    };
  }
}

/**
 * Server Action: Revalidate multiple paths at once
 *
 * @param paths - Array of paths to revalidate
 * @param type - Optional: "page" (default) or "layout"
 * @returns Promise<{ success: boolean; error?: string }>
 *
 * @example
 * ```tsx
 * await revalidateMultiplePaths(["/", "/posts", "/about"]);
 * ```
 */
export async function revalidateMultiplePaths(
  paths: string[],
  type?: "page" | "layout"
): Promise<{ success: boolean; error?: string }> {
  try {
    paths.forEach((path) => revalidatePath(path, type));
    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`Failed to revalidate paths: ${paths.join(", ")}`, error);
    return {
      success: false,
      error: `Cache revalidation failed for paths: ${paths.join(", ")} - ${message}`,
    };
  }
}

/**
 * Server Action: Combined revalidation of tags and paths
 * Use when a mutation affects both tagged data and specific routes
 *
 * @param options - Object containing tags and/or paths to revalidate
 * @returns Promise<{ success: boolean; error?: string }>
 *
 * @example
 * ```tsx
 * await revalidateCombined({
 *   tags: ["posts", "user-posts"],
 *   paths: ["/", "/posts"]
 * });
 * ```
 */
export async function revalidateCombined(options: {
  tags?: string[];
  paths?: string[];
  pathType?: "page" | "layout";
  profile?: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const profile = options.profile || "default";
    if (options.tags) {
      options.tags.forEach((tag) => revalidateTag(tag, profile));
    }
    if (options.paths) {
      options.paths.forEach((path) => revalidatePath(path, options.pathType));
    }
    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Failed to revalidate cache", error);
    return {
      success: false,
      error: `Cache revalidation failed - ${message}`,
    };
  }
}

/**
 * Predefined cache revalidation strategies for common scenarios
 */

/**
 * Revalidate everything related to posts
 */
export async function revalidatePostsCache(): Promise<{
  success: boolean;
  error?: string;
}> {
  return revalidateCombined({
    tags: ["posts", "post-list", "post-detail"],
    paths: ["/posts"],
  });
}

/**
 * Revalidate everything related to user profile
 */
export async function revalidateUserCache(): Promise<{
  success: boolean;
  error?: string;
}> {
  return revalidateCombined({
    tags: ["user-profile", "user-settings", "user-posts"],
    paths: ["/profile"],
  });
}

/**
 * Revalidate home page and associated data
 */
export async function revalidateHomeCache(): Promise<{
  success: boolean;
  error?: string;
}> {
  return revalidateCombined({
    tags: ["home-data", "featured-content"],
    paths: ["/"],
  });
}
