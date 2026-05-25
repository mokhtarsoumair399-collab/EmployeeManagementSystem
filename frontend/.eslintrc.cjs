module.exports = {
  root: true,
  // The code runs in the browser and uses modern JavaScript syntax.
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended'
  ],
  // Do not lint generated build output or this CommonJS config file.
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    // React is explicitly imported in JSX files for compatibility with classic JSX transforms.
    'no-unused-vars': ['error', { varsIgnorePattern: '^React$' }],
    // Warn if a file export pattern could interfere with Vite fast refresh.
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    // PropTypes are disabled because this project uses simple JS components.
    'react/prop-types': 'off'
  }
};
