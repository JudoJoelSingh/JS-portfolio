import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const eslintConfig = [
  // Keep generated output and framework-managed files out of linting.
  { ignores: [".next/**", "node_modules/**", "out/**", "build/**", "dist/**", "next-env.d.ts"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: { "react/no-unescaped-entities": "off" }
  }
];

export default eslintConfig;
