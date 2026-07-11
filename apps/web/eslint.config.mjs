// @ts-check

import withNuxt from './.nuxt/eslint.config.mjs';

import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

export default withNuxt(
    eslintPluginPrettierRecommended,

    {
        rules: {
            // --------------------
            // JavaScript
            // --------------------

            'no-alert': 'off',

            'no-console': 'off',

            'no-eval': 'error',

            'no-empty-function': 'error',

            'no-new-func': 'error',

            'no-implicit-coercion': 'error',

            'no-useless-return': 'error',

            'no-unused-expressions': 'error',

            'no-use-before-define': [
                'error',
                {
                    functions: false,
                    classes: false,
                },
            ],

            // --------------------
            // Vue
            // --------------------

            'vue/max-attributes-per-line': [
                'error',
                {
                    singleline: {
                        max: 1,
                    },

                    multiline: {
                        max: 1,
                    },
                },
            ],

            'vue/component-definition-name-casing': ['error', 'PascalCase'],

            'vue/html-self-closing': [
                'error',
                {
                    html: {
                        void: 'always',
                        normal: 'always',
                        component: 'always',
                    },
                },
            ],
        },
    }
);
