import js from '@eslint/js';

export default [
    {
        ignores: ['node_modules/**']
    },
    {
        files: ['**/*.js'],
        ...js.configs.recommended,
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                console: 'readonly'
            }
        },
        rules: {
            ...js.configs.recommended.rules,
            indent: ['error', 4, { SwitchCase: 1 }],
            quotes: ['error', 'single', { avoidEscape: true }],
            semi: ['error', 'always'],
            'eol-last': ['error', 'always'],
            'no-trailing-spaces': 'error',
            'new-parens': 'error',
            'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }]
        }
    }
];
