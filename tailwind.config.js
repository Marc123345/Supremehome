/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
    theme: {
        screens: { sm: '576px', md: '768px', lg: '992px', xl: '1200px', xxl: '1400px' },
        extend: {
            fontFamily: {
                display: ['var(--font-display)', 'sans-serif'],
                body: ['var(--font-body)', 'sans-serif'],
                mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
            },
            colors: {
                // Spec palette mapped onto Azzle Home 3 roles
                slate: { DEFAULT: '#0F172A', 2: '#1E293B', 3: '#334155' },
                steel: '#E2E8F0',
                concrete: '#F8FAFC',
                sand: '#EEF1F5',
                amber: { DEFAULT: '#D97706', dark: '#B45309', light: '#FBBF24' },
                ink: '#334155',
            },
        },
    },
    plugins: [],
}
