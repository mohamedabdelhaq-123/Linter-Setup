// eslint.config.js
export default [
  {
    files: ['**/*.js'],       // apply rules to all JS files
    languageOptions: {
      ecmaVersion: 2021,      // modern JS (optional chaining allowed)
      sourceType: 'module',   // allows import/export if needed
    },
    rules: {
      'semi': ['error', 'always'],         // require semicolons
      'quotes': ['error', 'single'],       // single quotes
      'eqeqeq': 'error',                   // use === instead of ==
      'curly': 'error',                    // always use curly braces for blocks
      'no-unused-vars': ['warn']           // warn about unused variables
    }
  }
];
