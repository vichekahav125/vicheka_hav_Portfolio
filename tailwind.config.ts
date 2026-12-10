import type { Config } from "tailwindcss";
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
export default { darkMode: "class", content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: { colors: { bg: v("bg"), card: v("card"), ink: v("ink"), mute: v("mute"), acc: v("acc") },
    fontFamily: { sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"] } } } } satisfies Config;
