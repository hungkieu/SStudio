import { config } from "@remotion/eslint-config-flat";

export default [
  ...[config].flat(),
  {
    files: ["src/**/*.{ts,tsx}", "shared/**/*.{ts,tsx}"],
    ignores: ["shared/font.ts", "shared/phim/font.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@fontsource/*", "@fontsource-variable/*", "@remotion/google-fonts*"],
              message: "Dùng FONT từ shared/font.ts. Font riêng của một video để trong thư mục video đó (AGENTS.md).",
            },
          ],
        },
      ],
    },
  },
];
