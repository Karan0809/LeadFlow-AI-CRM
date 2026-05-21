import daisyui from "daisyui";

const config = {

  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {},
  },

  plugins: [daisyui],

  daisyui: {

    themes: [
      "light",
      "dark",
    ],

  },

};

export default config;