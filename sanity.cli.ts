import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '4yxngtwt',
    dataset: 'production',
  },
  vite: {
    plugins: [
      {
        name: 'allow-studio-zoom',
        generateBundle(_, bundle) {
          // Sanity adds a zoom limit when it generates the HTML asset.
          const page = bundle['index.html']
          if (page?.type === 'asset' && typeof page.source === 'string') {
            page.source = page.source.replace('initial-scale=1, maximum-scale=1,', 'initial-scale=1,')
          }
        },
      },
    ],
  },
})
