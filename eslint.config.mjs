// Enforces CLAUDE.md rules where lint can: no `any` (rule 8), no href="#" (rule 6), no guarantees (docs/12).
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['.next/**', 'storybook-static/**', 'node_modules/**'] },
  ...tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      // Underscore-prefixed names are intentionally unused (stubs, compatibility params).
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }],
      'no-restricted-syntax': [
        'error',
        { selector: "JSXAttribute[name.name='href'][value.value='#']", message: 'No href="#" (CLAUDE.md rule 6).' },
        { selector: 'Literal[value=/\b(guaranteed|100% success)\b/i]', message: 'No outcome guarantees (docs/12).' },
        { selector: 'JSXText[value=/\b(guaranteed|100% success)\b/i]', message: 'No outcome guarantees (docs/12).' },
      ],
    },
  },
);
