// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    modules: ['@nuxt/eslint', '@pinia/nuxt', '@nuxt/ui', '@nuxtjs/i18n', '@nuxtjs/color-mode'],
    i18n: {
        strategy: 'prefix_except_default',
        defaultLocale: 'ru',
        locales: [
            { code: 'ru', name: 'Русский' },
            { code: 'en', name: 'English' },
        ],
    },
});
