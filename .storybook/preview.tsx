import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'

import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/inter/latin-900.css'
import '@fontsource/playfair-display/latin-400-italic.css'

import '../src/styles/index.css'

export default definePreview({
  addons: [addonA11y(), addonDocs()],

  globalTypes: {
    theme: {
      description: 'Portfolio colour theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'dark', title: 'Dark mode' },
          { value: 'light', title: 'Light mode' },
        ],
        dynamicTitle: true,
      },
    },
  },

  initialGlobals: {
    theme: 'dark',
  },

  decorators: [
    (Story, context) => {
      const theme = context.globals.theme === 'light' ? 'light' : 'dark'

      return (
        <div
          data-theme={theme}
          style={{
            minHeight: '100vh',
            padding: 'var(--spacing-lg)',
            backgroundColor: 'var(--color-background)',
            color: 'var(--color-text)',
            colorScheme: theme,
            fontFamily: 'var(--font-body)',
          }}
        >
          <Story />
        </div>
      )
    },
  ],

  parameters: {
    layout: 'fullscreen',

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    viewport: {
      options: {
        mobile: {
          name: 'Mobile — 393px',
          styles: {
            width: '393px',
            height: '852px',
          },
        },
        tablet: {
          name: 'Tablet — 768px',
          styles: {
            width: '768px',
            height: '1024px',
          },
        },
        laptop: {
          name: 'Laptop — 1280px',
          styles: {
            width: '1280px',
            height: '800px',
          },
        },
        desktop: {
          name: 'Desktop — 1440px',
          styles: {
            width: '1440px',
            height: '900px',
          },
        },
      },
    },
  },
})
