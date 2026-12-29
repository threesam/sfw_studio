import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'
import {codeInput} from '@sanity/code-input'

export default defineConfig({
  name: 'default',
  title: 'Skeleton Flowers',

  projectId: '4yxngtwt',
  dataset: 'production',

  // Keep existing links to documents under /desk.
  plugins: [structureTool({name: 'desk'}), visionTool(), codeInput()],

  schema: {
    types: schemaTypes,
  },
})
