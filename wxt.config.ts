import { defineConfig } from 'wxt';

export default defineConfig({
    modules: ['@wxt-dev/module-vue'],
    webExt: {
        startUrls: ['https://www.example.com'],
    },
});
