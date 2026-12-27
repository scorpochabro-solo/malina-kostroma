import tseslint from 'typescript-eslint'

export default [
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.ts', 'qa/**/*.mjs'],
    rules: {
      'no-debugger': 'error',
      'no-empty': 'error',
      'no-constant-binary-expression': 'error',
      'prefer-const': 'error'
    }
  }
]
