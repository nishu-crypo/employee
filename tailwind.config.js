/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                dark: {
                    900: '#0a0f1a',
                    800: '#0f172a',
                    700: '#1e293b',
                    600: '#334155',
                },
                emerald: {
                    50: '#ecfdf5',
                    100: '#d1fae5',
                    200: '#a7f3d0',
                    300: '#6ee7b7',
                    400: '#34d399',
                    500: '#10b981',
                    600: '#059669',
                    700: '#047857',
                    800: '#065f46',
                    900: '#064e3b',
                },
                teal: {
                    50: '#f0fdfa',
                    100: '#ccfbf1',
                    200: '#99f6e4',
                    300: '#5eead4',
                    400: '#2dd4bf',
                    500: '#14b8a6',
                    600: '#0d9488',
                    700: '#0f766e',
                    800: '#115e59',
                    900: '#134e4a',
                },
            },
            backgroundImage: {
                'gradient-dark': 'linear-gradient(to bottom, #0a0f1a, #0f172a)',
                'gradient-card':
                    'linear-gradient(to right, rgba(20, 184, 166, 0.1), rgba(5, 150, 105, 0.1))',
            },
            boxShadow: {
                glow: '0 0 15px rgba(16, 185, 129, 0.3)',
            },
        },
    },
    plugins: [],
};
