import { munieru } from '@munierujp/eslint-config'
import { globalIgnores } from 'eslint/config'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt().prepend(
  globalIgnores(['.nuxt/', '.output/', 'dist/', 'coverage/']),
  ...munieru({ ts: true, filesTs: ['**/*.vue'] })
)
