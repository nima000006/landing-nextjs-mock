import localFont from "next/font/local";

// export const dana = localFont({
//   src: [
//     {
//       path: "../../../public/fonts/fa/DanaFaNum-UltraLight.ttf",
//       weight: "100",
//       style: "normal",
//     },
//     {
//       path: "../../../public/fonts/fa/DanaFaNum-Thin.ttf",
//       weight: "300",
//       style: "normal",
//     },
//     {
//       path: "../../../public/fonts/fa/DanaFaNum-Regular.ttf",
//       weight: "400",
//       style: "normal",
//     },
//     {
//       path: "../../../public/fonts/fa/DanaFaNum-Medium.ttf",
//       weight: "600",
//       style: "normal",
//     },
//     {
//       path: "../../../public/fonts/fa/DanaFaNum-Bold.ttf",
//       weight: "700",
//       style: "normal",
//     },
//     {
//       path: "../../../public/fonts/fa/DanaFaNum-ExtraBold.ttf",
//       weight: "900",
//       style: "normal",
//     },
//   ],
//   variable: "--dana",
// });

export const kalameh = localFont({
  src: [
    {
      path: "../../../public/fonts/fa/kalameh-regulars.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/fa/kalameh-mediums.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/fa/kalameh-blacks.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--kalameh",
});

export const lalezar = localFont({
  src: [
    {
      path: "../../../public/fonts/fa/digi-lalehzar-plus-circles.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--lalezar",
});

export const roboto = localFont({
  src: [
    {
      path: "../../../public/fonts/roboto/Roboto-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--roboto",
  display: "swap",
});
