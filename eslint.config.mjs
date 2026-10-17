import withNuxt from './.nuxt/eslint.config.mjs'
import antfu from '@antfu/eslint-config'

export default withNuxt(
  antfu({
    ignores: [
      "*",
      "*/**",
      "!app",
      "!app/**",
      "app/models/*/**",
    ],
    stylistic: {
      linebreak: 'unix'
    },
    vue: {
      overrides: {
        'vue/first-attribute-linebreak': ['error', {
          singleline: 'beside',
          multiline: 'below'
        }],
        'vue/max-attributes-per-line': ['error', {
          "singleline": {
            "max": 1
          },      
          "multiline": {
            "max": 1
          }
        }]
      }
    },
    rules: {
      'e18e/prefer-spread-syntax': 'off',
      'n/prefer-global/process': ['error', 'always']
    }
  })
)
