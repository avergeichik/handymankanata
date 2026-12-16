// Colours are Material 3 roles. Their values, light and dark, live as CSS
// variables in src/index.css.
const role = (name) => `rgb(var(--md-${name}) / <alpha-value>)`
const roles = [
  'primary', 'on-primary', 'primary-container', 'on-primary-container',
  'secondary-container', 'on-secondary-container', 'tertiary', 'accent',
  'surface', 'surface-low', 'surface-container', 'surface-high',
  'on-surface', 'on-surface-variant', 'outline', 'outline-variant',
  'inverse-surface', 'inverse-on-surface', 'error',
]

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: Object.fromEntries(roles.map((r) => [r, role(r)])),
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      transitionTimingFunction: { emphasized: 'cubic-bezier(0.2, 0, 0, 1)' },
    },
  },
  plugins: [],
}
