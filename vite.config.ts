import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import basicSsl from '@vitejs/plugin-basic-ssl';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';

export default defineConfig({
  plugins: [
    vue(),
    basicSsl(), // 這會自動生成一個開發用的自簽署憑證
    vueDevTools(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  base: './',

  server: {
    // proxy: {
    //   '/cbsController': {
    //     target: env.VITE_API_BASE_URL,
    //     changeOrigin: true,
    //     secure: false,
    //   },
    // },
  },
});
