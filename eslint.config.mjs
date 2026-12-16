import js from '@eslint/js'
import tseslint from 'typescript-eslint'

const legacyConfigs = tseslint.config(
  {
    ignores: ['**/dist/**', 'examples/next/.next/**', 'examples/next/payload-types.ts'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
)

// Biome handles these rules. Keep the remaining framework and TypeScript checks.
const biomeRules = new Set([
  '@typescript-eslint/no-duplicate-enum-values',
  '@typescript-eslint/no-misused-new',
  '@typescript-eslint/no-non-null-asserted-optional-chain',
  '@typescript-eslint/no-unnecessary-type-constraint',
  '@typescript-eslint/no-unsafe-declaration-merging',
  'constructor-super',
  'getter-return',
  'no-async-promise-executor',
  'no-class-assign',
  'no-compare-neg-zero',
  'no-const-assign',
  'no-constant-binary-expression',
  'no-debugger',
  'no-dupe-args',
  'no-dupe-class-members',
  'no-dupe-keys',
  'no-duplicate-case',
  'no-empty-character-class',
  'no-empty-pattern',
  'no-ex-assign',
  'no-extra-boolean-cast',
  'no-fallthrough',
  'no-func-assign',
  'no-global-assign',
  'no-import-assign',
  'no-irregular-whitespace',
  'no-misleading-character-class',
  'no-new-native-nonconstructor',
  'no-obj-calls',
  'no-prototype-builtins',
  'no-redeclare',
  'no-regex-spaces',
  'no-self-assign',
  'no-setter-return',
  'no-shadow-restricted-names',
  'no-sparse-arrays',
  'no-this-before-super',
  'no-unreachable',
  'no-unsafe-finally',
  'no-unsafe-negation',
  'no-unsafe-optional-chaining',
  'no-unused-labels',
  'no-useless-backreference',
  'no-useless-catch',
  'no-with',
  'use-isnan',
  'valid-typeof',
])

export default legacyConfigs.map((config) => {
  if (!config.rules) return config
  return {
    ...config,
    rules: Object.fromEntries(
      Object.entries(config.rules).filter(([name]) => !biomeRules.has(name)),
    ),
  }
})
