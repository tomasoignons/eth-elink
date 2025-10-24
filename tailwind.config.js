/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        'green': {
          '900': '#344e41', // darkest green
          '800': '#3a5a40', // dark green
          '600': '#588157', // medium green
          '400': '#a3b18a', // light green
          '100': '#dad7cd', // lightest green
        },
        'eth': {
          'darkest': '#344e41',
          'dark': '#3a5a40',
          'medium': '#588157',
          'light': '#a3b18a',
          'lightest': '#dad7cd',
        }
      }
    },
  },
  plugins: [],
}