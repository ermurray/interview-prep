// ESLint flat config. Run with `npm run lint` (or `npm run lint:fix`).
//
// Base: Airbnb style (eslint-config-airbnb-extended), with Prettier handling formatting.
// On top of that, rules tuned for three kinds of files:
//   1. Question files (prep-questions*/)  - stubs on main, your solutions on practice
//   2. Tests (tests*/)                    - load solutions dynamically with `await load(...)`
//   3. Tooling (run-tests.ts, scripts/, eslint.config.ts)
import js from '@eslint/js';
import { configs, plugins } from 'eslint-config-airbnb-extended';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';
import type { Rule } from 'eslint';

// Small local rule: every question file must have a named export, because the tests load
// solutions with `const { fn } = await load(...)`. (import-x/no-unused-modules could check this,
// but it is a no-op under ESLint 10.)
const requireNamedExport: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: { description: 'Question files must export their solution by name' },
    messages: {
      missing:
        'This question file exports nothing. The tests import the solution by name, so keep the `export { ... };` line at the bottom.',
    },
    schema: [],
  },
  create(context) {
    return {
      'Program:exit': (program) => {
        if (!program.body.some((node) => node.type === 'ExportNamedDeclaration')) {
          context.report({ loc: { line: 1, column: 0 }, messageId: 'missing' });
        }
      },
    };
  },
};

const local = { rules: { 'require-named-export': requireNamedExport } };

export default [
  { ignores: ['node_modules/'] },

  // ---- base: ESLint recommended + Airbnb (JS, Node, TypeScript) ----
  { name: 'js/recommended', ...js.configs.recommended },
  plugins.stylistic,
  plugins.importX,
  plugins.node,
  plugins.typescriptEslint,
  ...configs.base.recommended,
  ...configs.node.recommended,
  ...configs.base.typescript,

  // ---- everything ----
  {
    name: 'project/all-files',
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.node,
      // Type-aware linting (uses tsconfig.json automatically)
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      // Node ESM needs the file extension on relative imports (unlike a bundler/Next.js project).
      'import-x/extensions': ['error', 'ignorePackages'],
      'import-x/no-mutable-exports': 'error',
      'import-x/first': 'error',
      eqeqeq: ['error', 'smart'], // allows `x == null`
      'no-var': 'error',
      'prefer-const': 'warn',
      // Airbnb bans for...in / for...of / labelled statements. Plain loops are allowed here:
      // they can break/continue/return early (array methods can't), and they don't create
      // a callback per element. `with` needs no ban: ES modules are strict, so it's a syntax error.
      'no-restricted-syntax': 'off',
      // ESM has no __filename/__dirname, so files recreate them under the same names.
      'no-underscore-dangle': ['error', { allow: ['__filename', '__dirname'] }],
    },
  },

  // ---- 1. question files ----
  {
    name: 'project/question-files',
    files: ['prep-questions*/**/*.ts'],
    plugins: { local },
    rules: {
      // Stubs are `(A, K) => { // your solution here }`, so parameters are unused until you
      // answer. Unused local variables are still reported.
      '@typescript-eslint/no-unused-vars': ['error', { args: 'none' }],
      // Stub getters (`get size() {}`) have no body yet. The tests check that your getters
      // return the right thing, so nothing is lost by turning this off.
      'getter-return': 'off',
      // Loop-style solutions: `i++` in for loops, `continue` as a guard clause, and labelled
      // break/continue to leave nested loops.
      'no-plusplus': 'off',
      'no-labels': 'off',
      'no-continue': 'off',
      // Stub classes have empty constructors and methods that don't use `this` yet.
      '@typescript-eslint/no-useless-constructor': 'off',
      '@typescript-eslint/class-methods-use-this': 'off',
      'class-methods-use-this': 'off',
      // The tests do `const { fn } = await load(...)`, so every question file needs a named
      // export...
      'local/require-named-export': 'error',
      // ...and no default export (it would be invisible to the tests).
      'import-x/no-default-export': 'error',
      // Off on purpose: the tests load solutions dynamically, so static analysis sees every
      // export as unused, and each question has a single named export by design.
      'import-x/no-unused-modules': 'off',
      'import-x/prefer-default-export': 'off',
    },
  },

  // ---- 2. tests ----
  {
    name: 'project/tests',
    files: ['tests*/**/*.ts'],
    rules: {
      // Tests often declare parameters they don't read to give a function the right
      // arity, e.g. `function (a, b) { return arguments.length; }`. Prefix those with _
      // or add an eslint-disable comment explaining why.
      '@typescript-eslint/no-unused-vars': [
        'error',
        { args: 'after-used', argsIgnorePattern: '^_' },
      ],
      // Deliberate fixtures: polyfill tests patch prototypes, promise tests reject with
      // non-Error values and use `new Promise((r) => setTimeout(r, ms))`.
      'no-extend-native': 'off',
      'prefer-promise-reject-errors': 'off',
      'no-promise-executor-return': 'off',
      '@typescript-eslint/no-unused-expressions': ['error', { allowTernary: true }],
      'no-plusplus': 'off',
      // Fixture classes live next to the tests that use them.
      'max-classes-per-file': 'off',
      // Some tests await one step at a time on purpose.
      'no-await-in-loop': 'off',
      // Callbacks may refer to variables declared after them (they run later).
      '@typescript-eslint/no-use-before-define': [
        'error',
        { functions: false, classes: true, variables: false },
      ],
      // The loader checks which solution file exists before importing it.
      'n/no-sync': 'off',
    },
  },

  // ---- 3. tooling ----
  {
    name: 'project/tooling',
    files: ['run-tests.ts', 'scripts/**/*.ts', 'eslint.config.ts'],
    rules: {
      'no-console': 'off',
      // CLI scripts: a shebang, synchronous file reads and process.exit are expected.
      'n/hashbang': 'off',
      'n/no-sync': 'off',
      'n/no-process-exit': 'off',
      'no-continue': 'off',
      'no-plusplus': 'off',
      // Tooling uses dev-only packages (the TypeScript compiler, ESLint plugins).
      'import-x/no-extraneous-dependencies': ['error', { devDependencies: true }],
    },
  },

  // Must be last: turns off every rule that would conflict with Prettier
  prettierConfig,
];
