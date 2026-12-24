import js from '@eslint/js';
import { importX } from 'eslint-plugin-import-x';
import pluginNode from 'eslint-plugin-n';
import pluginPerfectionist from 'eslint-plugin-perfectionist';
import pluginPrettier from 'eslint-plugin-prettier';
import pluginPromise from 'eslint-plugin-promise';
import pluginSecurity from 'eslint-plugin-security';
import pluginSimpleImportSort from 'eslint-plugin-simple-import-sort';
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
            perfectionist: pluginPerfectionist,
            prettier: pluginPrettier,
            'simple-import-sort': pluginSimpleImportSort,
            unicorn: pluginUnicorn,
        },
        rules: {
            'import-x/extensions': ['error', 'ignorePackages'],

            // NOTE: Currently broken. URL: https://github.com/import-js/eslint-plugin-import/issues/3082
            'n/no-unpublished-import': 'off',
            'n/no-unsupported-features/es-syntax': 'off',

            'perfectionist/sort-objects': [
                'warn',
                { ignoreCase: false, type: 'natural', useConfigurationIf: { objectType: 'destructured' } },
                { ignoreCase: false, type: 'alphabetical' },
            ],
            'prettier/prettier': [
                'error',
                {
                    printWidth: 120,
                    singleQuote: true,
                    tabWidth: 4,
                },
            ],
            'security/detect-object-injection': 'off',
            'simple-import-sort/imports': [
                'error',
                {
                    groups: [
                        ['^node:'],
                        ['^react', '^@?\\w'],
                        ['^(constants)(/.*|$)'],
                        ['^(api|assets|components|contexts|hooks|interfaces|lib|pages|router|types)(/.*|$)'],
                        ['^\\u0000'],
                        ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
                        ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
                        ['^.+\\.s?css$'],
                    ],
                },
            ],
            'sonarjs/no-nested-functions': 'off',
            'unicorn/prefer-node-protocol': 'error',
        },
    },
];
