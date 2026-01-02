// Import withMT from the Material Tailwind package
const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-gray': '#444444',
        'custom-gray-hover': '#242323',
        'nav-top-color': '#010e47',
        'logo-light-blue': '#50AEC4',
        'logo-blue': '#4A54A9',
      },
      fontSize: {
        base: '14px',
      },
      fontFamily: {
        'custom-times-new-roman': ['Times New Roman', 'serif'],
        'custom-open-sans': ['Open Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
});
