import js from "@eslint/js"
import { defineConfig } from "eslint/config"
import prettierConfig from "eslint-config-prettier"
import onlyWarnPlugin from "eslint-plugin-only-warn"
import prettierPlugin from "eslint-plugin-prettier"
import simpleImportSortPlugin from "eslint-plugin-simple-import-sort"
import sortDestructureKeysPlugin from "eslint-plugin-sort-destructure-keys"
import tseslint from "typescript-eslint"

export default defineConfig([
  {
    ignores: ["dist/**", "src/generated/**"]
  },
  {
    files: ["./src/**/*.{js,mjs,cjs,ts,mts,cts}", "./eslint.config.mjs"],
    plugins: {
      js,
      onlyWarnPlugin,
      "simple-import-sort": simpleImportSortPlugin,
      "sort-destructure-keys": sortDestructureKeysPlugin,
      prettier: prettierPlugin
    },
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      prettierConfig
    ],
    languageOptions: {
      globals: {}
    },
    rules: {
      "prettier/prettier": [
        1,
        {
          semi: false,
          trailingComma: "none",
          arrowParens: "avoid"
        }
      ],
      "@typescript-eslint/explicit-function-return-type": [
        1,
        {
          allowExpressions: true
        }
      ],
      "@typescript-eslint/member-ordering": [
        1,
        {
          default: {
            memberTypes: [
              "public-method",
              "protected-method",
              "private-method",
              "#private-method"
            ],
            order: "as-written"
          }
        }
      ],
      "@typescript-eslint/explicit-member-accessibility": [
        1,
        {
          overrides: {
            constructors: "no-public"
          }
        }
      ],
      "sort-destructure-keys/sort-destructure-keys": 1,
      "simple-import-sort/exports": 1,
      "simple-import-sort/imports": [
        1,
        {
          groups: [["^\\u0000", "^node:", "^@?\\w", "^", "^\\."]]
        }
      ]
    }
  }
])
