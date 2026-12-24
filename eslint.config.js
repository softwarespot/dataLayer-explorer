import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import { importX } from 'eslint-plugin-import-x';
import pluginNode from 'eslint-plugin-n';
import perfectionist from 'eslint-plugin-perfectionist';
import pluginPromise from 'eslint-plugin-promise';
import pluginSecurity from 'eslint-plugin-security';
import pluginSonarjs from 'eslint-plugin-sonarjs';
import pluginUnicorn from 'eslint-plugin-unicorn';
import globals from 'globals';

export default [
    js.configs.recommended,
    importX.flatConfigs.recommended,
    pluginNode.configs['flat/recommended-script'],
    pluginPromise.configs['flat/recommended'],
    pluginSecurity.configs.recommended,
    pluginSonarjs.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 'latest',
            globals: {
                ...globals.browser,
                ...globals.node,
                chrome: 'readonly',
            },
            sourceType: 'module',
        },
        plugins: {
            perfectionist,
            unicorn: pluginUnicorn,
        },
        rules: {
            'import-x/extensions': ['error', 'ignorePackages'],

            // NOTE: Currently broken. URL: https://github.com/import-js/eslint-plugin-import/issues/3082
            'n/no-unpublished-import': 'off',
            'n/no-unsupported-features/es-syntax': 'off',

            'perfectionist/sort-imports': ['error', { order: 'asc', type: 'natural' }],
            'perfectionist/sort-objects': ['warn', { order: 'asc', type: 'natural' }],
            'security/detect-object-injection': 'off',
            'sonarjs/no-nested-functions': 'off',
            'unicorn/prefer-node-protocol': 'error',
        },
    },
    eslintConfigPrettier,
];
