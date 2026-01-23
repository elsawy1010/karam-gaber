/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#EF4444',
                secondary: '#22C55E',
                dark: {
                    DEFAULT: '#111827',
                    900: '#111827',
                    800: '#1F2937',
                }
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                arabic: ['Cairo', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
