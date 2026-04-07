import type { Linter } from "eslint";
import prettier from "eslint-plugin-prettier/recommended";
import tseslint from "typescript-eslint";
import globals from "globals";
import pluginJs from "@eslint/js";

const config: Linter.Config[] = [
  {
    ignores: [".eslintrc.js"],
  },

  // JavaScript
  pluginJs.configs.recommended,

  // TypeScript
  ...tseslint.configs.recommended,

  {
    rules: {
      "no-useless-assignment": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-floating-promises": "warn",
      "@typescript-eslint/no-unsafe-argument": "warn",
      "prettier/prettier": "error",
      "@typescript-eslint/interface-name-prefix": "off",
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
    },
  },

  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: "commonjs",
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
    },
  },

  // Prettier
  prettier,

  {
    rules: {
      "prettier/prettier": ["warn", { singleQuote: false }],
    },
  },

  {
    ignores: ["node_modules", "dist"],
  },
];

export default config;
