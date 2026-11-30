import clsx from "clsx";
import { BackgroundGlowProps } from "./BackgroundGlowTypes";

export default function BackgroundGlow({
  children,
  className,

  leftColor = "var(--color-primary-800)",
  rightColor = "var(--color-primary-800)",

  leftOpacity = 0.28,
  rightOpacity = 0.24,

  leftPosition = "-8% 50%",
  rightPosition = "108% 42%",

  leftRadius = "clamp(420px,48vw,820px)",
  rightRadius = "clamp(420px,48vw,820px)",

  fadeEnd = "98%",

  verticalExtend = "1050px",
}: BackgroundGlowProps) {
  return (
    <section className={clsx("relative isolate", className)}>
      {/* Glow Layer */}
      <div
        className="pointer-events-none absolute left-1/2 -z-10 w-screen -translate-x-1/2"
        style={{
          top: `calc(-1 * ${verticalExtend})`,
          bottom: `calc(-1 * ${verticalExtend})`,
          background: `
            radial-gradient(
              circle ${leftRadius} at ${leftPosition},
              color-mix(in srgb, ${leftColor} ${leftOpacity * 100}%, transparent) 0%,
              color-mix(in srgb, ${leftColor} ${leftOpacity * 70}%, transparent) 28%,
              color-mix(in srgb, ${leftColor} ${leftOpacity * 35}%, transparent) 55%,
              color-mix(in srgb, ${leftColor} ${leftOpacity * 15}%, transparent) 78%,
              transparent ${fadeEnd}
            ),

            radial-gradient(
              circle ${rightRadius} at ${rightPosition},
              color-mix(in srgb, ${rightColor} ${rightOpacity * 100}%, transparent) 0%,
              color-mix(in srgb, ${rightColor} ${rightOpacity * 70}%, transparent) 28%,
              color-mix(in srgb, ${rightColor} ${rightOpacity * 35}%, transparent) 55%,
              color-mix(in srgb, ${rightColor} ${rightOpacity * 15}%, transparent) 78%,
              transparent ${fadeEnd}
            )
          `,
        }}
      />

      <div className="relative z-10">{children}</div>
    </section>
  );
}
