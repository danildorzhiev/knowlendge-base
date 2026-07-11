export default {
    customSyntax: 'postcss-scss',

    overrides: [
        {
            files: ['**/*.vue'],
            customSyntax: 'postcss-html',
        },
    ],

    extends: [
        'stylelint-config-standard',
        'stylelint-config-standard-scss',
        'stylelint-config-css-modules',
    ],

    plugins: [
        'stylelint-order',
    ],

    rules: {
        'selector-class-pattern': null,

        'scss/comment-no-empty': null,

        'shorthand-property-no-redundant-values': null,

        'property-no-vendor-prefix': null,

        'value-no-vendor-prefix': true,

        'selector-no-vendor-prefix': true,


        'declaration-no-important': true,


        'no-descending-specificity': null,


        'selector-pseudo-element-colon-notation': 'single',


        'order/properties-order': [
            'content',

            'position',
            'top',
            'right',
            'bottom',
            'left',
            'z-index',

            'display',

            'align-items',
            'justify-content',
            'align-content',
            'align-self',

            'flex',
            'flex-direction',
            'flex-wrap',

            'width',
            'min-width',
            'max-width',

            'height',
            'min-height',
            'max-height',

            'margin',
            'margin-top',
            'margin-right',
            'margin-bottom',
            'margin-left',

            'padding',
            'padding-top',
            'padding-right',
            'padding-bottom',
            'padding-left',

            'border',
            'border-radius',

            'background',

            'overflow',

            'font',
            'font-family',
            'font-size',
            'font-weight',

            'line-height',

            'color',

            'opacity',

            'transform',

            'transition',

            'animation',

            'cursor',
        ],


        'at-rule-no-unknown': null,

        'scss/at-rule-no-unknown': true,


        'function-no-unknown': [
            true,
            {
                ignoreFunctions: [
                    'v-bind',
                ],
            },
        ],
    },
};