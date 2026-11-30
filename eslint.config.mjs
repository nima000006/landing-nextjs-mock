import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Console and debugging
      "no-console": ["error", { allow: ["warn", "error"] }],
      "no-debugger": "error",

      // Code quality
      eqeqeq: ["error", "always"],
      curly: "off",
      "no-var": "error",
      "prefer-const": "error",
      "@typescript-eslint/no-explicit-any": "off",
      // Style and formatting
      semi: ["error", "always"],
      "no-trailing-spaces": "error",

      // Variables
      "no-unused-vars": ["warn", { args: "none" }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
