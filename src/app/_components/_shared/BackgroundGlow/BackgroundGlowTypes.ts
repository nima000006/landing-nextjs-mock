import { ReactNode } from "react";

export type BackgroundGlowProps = {
  children: ReactNode;
  className?: string;

  /**
   * Tailwind CSS Variables
   * مثال:
   * var(--color-primary-200)
   * var(--color-sky-300)
   */
  leftColor?: string;
  rightColor?: string;

  leftOpacity?: number;
  rightOpacity?: number;

  /**
   * محل مرکز Glow
   */
  leftPosition?: string;
  rightPosition?: string;

  /**
   * اندازه Glow
   */
  leftRadius?: string;
  rightRadius?: string;

  /**
   * محل پایان Fade
   */
  fadeEnd?: string;

  /**
   * Extend بالا و پایین
   */
  verticalExtend?: string;
};
