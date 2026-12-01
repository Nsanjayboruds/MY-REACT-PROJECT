import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

// tailwind.config.js
export default {
  darkMode: 'class', // IMPORTANT for using "dark:" classes
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};                                                                                                                                                                                                        
