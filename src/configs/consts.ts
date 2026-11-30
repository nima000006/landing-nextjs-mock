export const apiCacheRevalidateSeconds =
  parseInt(process.env.API_CACHE_REVALIDATE_SECONDS ?? "600", 10) || 600;
