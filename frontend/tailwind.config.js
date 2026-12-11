/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#202622',
        'primary-container': '#343D36',
        secondary: '#8D7446',
        accent: '#71816F',
        tertiary: '#B79A62',
        surface: '#F6F4EF',
        'surface-container': '#EFEEE8',
        'surface-container-low': '#F1F0EA',
        'surface-container-lowest': '#FBFAF7',
        'surface-container-high': '#EAE7DC',
        'surface-container-highest': '#E6E3DB',
        'on-primary': '#F6F4EF',
        'on-surface': '#252824',
        'on-surface-variant': '#73786F',
        'inverse-surface': '#202622',
        'inverse-on-surface': '#F6F4EF',
        outline: '#D9D6CC',
        'outline-variant': '#E6E3DB',
        error: '#B42318',
        'error-container': '#FDECEC',
        'on-error-container': '#7F1D1D'
      },
      fontFamily: {
        headline: ["Plus Jakarta Sans", "sans-serif"],
        display: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
        label: ["Plus Jakarta Sans", "sans-serif"],
        editorial: ["Instrument Serif", "serif"]
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
  darkMode: 'class'
}
