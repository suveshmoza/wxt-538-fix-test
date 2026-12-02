import { createApp } from 'vue';

import Search from './Search.vue';

export default defineContentScript({
    matches: ['*://*.example.com/*'],
    cssInjectionMode: 'ui',

    async main(ctx) {
        const ui = await createShadowRootUi(ctx, {
            name: 'search-ui',
            position: 'inline',
            anchor: 'body',
            onMount: (container) => {
                const app = createApp(Search);
                app.mount(container);
                return app;
            },
            onRemove: (app) => {
                app?.unmount();
            },
        });

        ui.mount();
    },
});
