import type { Decorator, Preview } from '@storybook/react-vite'
import '../../config/tailwind.css'

const withTheme: Decorator = (Story, context) => {
  const theme = String(context.globals.theme)
  const forced = theme === 'system' ? undefined : theme

  return (
    <div data-theme={forced} className="min-h-screen bg-canvas text-ink">
      <Story />
    </div>
  )
}

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    a11y: { test: 'error' }
  },
  globalTypes: {
    theme: {
      description: 'Тема оформления',
      toolbar: {
        icon: 'contrast',
        items: [
          { value: 'system', title: 'Как в системе' },
          { value: 'light', title: 'Основная' },
          { value: 'dark', title: 'Тёмная' }
        ],
        dynamicTitle: true
      }
    }
  },
  initialGlobals: {
    theme: 'system'
  },
  decorators: [withTheme]
}

export default preview
