import js from "@eslint/js"
import { defineConfig } from "eslint/config"
import prettierConfig from "eslint-config-prettier"
import onlyWarnPlugin from "eslint-plugin-only-warn"
import prettierPlugin from "eslint-plugin-prettier"
import tseslint from "typescript-eslint"

export default defineConfig([
  {
    ignores: ["dist/**"]
  },
  {
    files: ["./src/**/*.{ts,tsx}", "./eslint.config.mjs"],
    plugins: {
      onlyWarnPlugin,
      prettier: prettierPlugin
    },
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      prettierConfig
    ],
    rules: {
      "prettier/prettier": [
        1,
        {
          semi: false,
          trailingComma: "none",
          arrowParens: "avoid"
        }
      ]
    }
  },
  {
    files: ["src/shared/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        2,
        {
          patterns: [
            {
              group: ["@/routes/*", "@/routes"],
              message:
                "shared/ must not import from routes/ (routes import from shared/ only)."
            }
          ]
        }
      ]
    }
  }
])
