/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
    theme: {
      extend: {
        colors: {
          primary: {
            500: '#8A2BE2', // Violeta dinámico
            600: '#7B2CBF',
            DEFAULT: '#8A2BE2',
            foreground: '#ffffff',
          },
          secondary: {
            DEFAULT: '#4cc9f0',
            foreground: '#ffffff',
          },
          background: '#f4f7fc',
          surface: '#ffffff',
          clay: {
            light: '#ffffff',
            dark: '#d9d9d9',
          },
          border: "hsl(var(--border))",
          input: "hsl(var(--input))",
          ring: "hsl(var(--ring))",
          foreground: "hsl(var(--foreground))",
          muted: {
            DEFAULT: "hsl(var(--muted))",
            foreground: "hsl(var(--muted-foreground))",
          },
          accent: {
            DEFAULT: "hsl(var(--accent))",
            foreground: "hsl(var(--accent-foreground))",
          },
          popover: {
            DEFAULT: "hsl(var(--popover))",
            foreground: "hsl(var(--popover-foreground))",
          },
          card: {
            DEFAULT: "hsl(var(--card))",
            foreground: "hsl(var(--card-foreground))",
          },
        },
        boxShadow: {
          'soft-ui': '15px 15px 30px #d9d9d9, -15px -15px 30px #ffffff',
          'soft-ui-inset': 'inset 10px 10px 20px #d9d9d9, inset -10px -10px 20px #ffffff',
          'soft-ui-sm': '5px 5px 10px #d9d9d9, -5px -5px 10px #ffffff',
        },
        borderRadius: {
          'clay': '2rem',
          lg: "var(--radius)",
          md: "calc(var(--radius) - 2px)",
          sm: "calc(var(--radius) - 4px)",
        }
      }
    },
    plugins: [require("tailwindcss-animate")],
  }
