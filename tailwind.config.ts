import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: {
          "primary": '#121212'
        },
        blue: {
          "primary": '#735240'
        },
        Saffron: {
          "primary": '#FC9E4F'
        },
        gray: {
          "primary": '#656565'
        }
      }
    },
  },
  plugins: [],
};
export default config;
