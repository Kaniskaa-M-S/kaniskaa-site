/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink:  '#19183B',
        linen:'#F5EFE6',
        sand: '#E8DFCA',
        sky:  '#6D94C5',
        mist: '#CBDCEB',
      },
    },
  },
  plugins: [],
}
