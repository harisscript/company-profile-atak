import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // ADR-003: konten hanya boleh diakses lewat repository layer (src/lib/content).
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/lib/content/**", "src/data/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/data", "@/data/*", "**/data/*"],
              message:
                "Akses konten wajib lewat '@/lib/content' (ADR-003), jangan import src/data langsung.",
            },
          ],
        },
      ],
    },
  },
  {
    // Design system: warna wajib lewat token brand (dokumen 04), bukan hex literal di className.
    files: ["src/components/**/*.tsx", "src/app/**/*.tsx"],
    ignores: ["src/components/ui/**", "src/app/**/opengraph-image.tsx", "src/app/icon.tsx"],
    rules: {
      "no-restricted-syntax": [
        "warn",
        {
          selector: "JSXAttribute[name.name='className'] Literal[value=/#[0-9a-fA-F]{3,8}\\b/]",
          message: "Gunakan token warna brand (bg-navy, text-gold, …), bukan hex literal.",
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "out-pages/**", "build/**", "next-env.d.ts", "docs/**"]),
]);

export default eslintConfig;
