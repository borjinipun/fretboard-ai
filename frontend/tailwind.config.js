/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'tech-dark': '#0f172a',
                'tech-card': '#1e293b',
                'tech-accent': '#38bdf8',
                'tech-text': '#e2e8f0'
            }
        },
    },
    plugins: [],
}
