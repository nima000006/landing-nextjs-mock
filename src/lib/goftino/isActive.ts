export const isGoftinoActive: boolean =
  !!process.env.NEXT_PUBLIC_GOFTINO_KEY &&
  process.env.NEXT_PUBLIC_IS_GOFTINO_ACTIVE === "true";
