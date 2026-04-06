import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1890ff",
        secondary: "#52c41a",
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false, // Ant Design takes care of its own base styles
  },
};
export default config;
