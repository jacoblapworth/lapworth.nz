import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineMain } from '@storybook/nextjs-vite/node'
import { mergeConfig } from 'vite'

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value: string): string {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)))
}

export default defineMain({
  addons: [
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('@storybook/addon-links'),
    getAbsolutePath('@storybook/addon-themes'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@chromatic-com/storybook'),
  ],
  docs: {},
  framework: {
    name: getAbsolutePath('@storybook/nextjs-vite'),
    options: {},
  },
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  viteFinal(config) {
    return mergeConfig(config, {
      resolve: {
        alias: [
          {
            find: '@/public',
            replacement: fileURLToPath(new URL('../public', import.meta.url)),
          },
          {
            find: '@/storybook',
            replacement: fileURLToPath(new URL('.', import.meta.url)),
          },
          {
            find: '@/styled',
            replacement: fileURLToPath(new URL('../.styled', import.meta.url)),
          },
          {
            find: '@',
            replacement: fileURLToPath(new URL('../src', import.meta.url)),
          },
        ],
      },
    })
  },
})
