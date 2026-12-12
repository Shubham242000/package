import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'

export default defineConfig({
    plugins: [vue(), dts({ tsconfigPath: './tsconfig.json' })], // teaches Vite to understand .vue files
    build: {
        lib: {
            entry: 'src/index.ts',     // the front door: start here
            formats: ['es'],           // output modern `import/export` JS
            fileName: 'index',         // → dist/index.js
            cssFileName: 'style',      // → dist/style.css
        },
        rollupOptions: {
            external: ['vue'],         // DON'T put Vue inside the box
        },
    },
})