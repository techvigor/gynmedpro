import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // === Paleta Gynmed (Design System "Santuário de Precisão") ===
        // Primárias
        'primary':                    '#0059af',
        'primary-container':          '#1271d8',
        'on-primary':                 '#ffffff',
        'on-primary-container':       '#f8f8ff',
        'primary-fixed':              '#d6e3ff',
        'primary-fixed-dim':          '#a9c7ff',
        'on-primary-fixed':           '#001b3d',
        'on-primary-fixed-variant':   '#00468c',
        // Secundárias (azul teal escuro — usado em headers/brand)
        'secondary':                  '#396285',
        'secondary-container':        '#add6fe',
        'on-secondary':               '#ffffff',
        'on-secondary-container':     '#345d80',
        'secondary-fixed':            '#cde5ff',
        'secondary-fixed-dim':        '#a2cbf3',
        'on-secondary-fixed':         '#001d32',
        'on-secondary-fixed-variant': '#1e4a6c',
        // Terciárias (turquesa — para sucesso/destaque)
        'tertiary':                   '#006654',
        'tertiary-container':         '#00816b',
        'on-tertiary':                '#ffffff',
        'on-tertiary-container':      '#e1fff4',
        'tertiary-fixed':             '#76f9d9',
        'tertiary-fixed-dim':         '#56dcbd',
        'on-tertiary-fixed':          '#002019',
        'on-tertiary-fixed-variant':  '#005142',
        // Surfaces (hierarquia de profundidade tonal)
        'surface':                    '#f8f9fa',
        'surface-bright':             '#f8f9fa',
        'surface-dim':                '#d9dadb',
        'surface-container-lowest':   '#ffffff',
        'surface-container-low':      '#f3f4f5',
        'surface-container':          '#edeeef',
        'surface-container-high':     '#e7e8e9',
        'surface-container-highest':  '#e1e3e4',
        'surface-variant':            '#e1e3e4',
        'surface-tint':               '#005db7',
        // On-Surface
        'on-surface':                 '#191c1d',
        'on-surface-variant':         '#414753',
        'on-background':              '#191c1d',
        'background':                 '#f8f9fa',
        // Inverse
        'inverse-surface':            '#2e3132',
        'inverse-on-surface':         '#f0f1f2',
        'inverse-primary':            '#a9c7ff',
        // Bordas
        'outline':                    '#727784',
        'outline-variant':            '#c1c6d5',
        // Erros
        'error':                      '#ba1a1a',
        'error-container':            '#ffdad6',
        'on-error':                   '#ffffff',
        'on-error-container':         '#93000a',
        // Gynmed brand direto
        'gynmed-navy':                '#0B3D5E',
        'gynmed-blue':                '#1271D8',
        'gynmed-teal':                '#4DD4B6',
      },
      fontFamily: {
        headline: ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
        body:     ['var(--font-inter)', 'Inter', 'sans-serif'],
        label:    ['var(--font-inter)', 'Inter', 'sans-serif'],
        inter:    ['var(--font-inter)', 'Inter', 'sans-serif'],
        montserrat: ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        sm:      '0.25rem',
        md:      '0.5rem',
        lg:      '0.75rem',
        xl:      '1rem',
        '2xl':   '1.25rem',
        full:    '9999px',
      },
      boxShadow: {
        // Sombra ambiente do Design System (derivada do azul profundo)
        'ambient':     '0 8px 24px rgba(11, 61, 94, 0.06)',
        'ambient-md':  '0 12px 32px rgba(11, 61, 94, 0.10)',
        'ambient-lg':  '0 20px 48px rgba(11, 61, 94, 0.14)',
        'primary':     '0 4px 16px rgba(18, 113, 216, 0.20)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}

export default config
