import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

// https://vite.dev/config/
export default defineConfig({
    base:"/invoice",
    plugins: [svelte()],
    css: {
        preprocessorOptions: {
            scss: {
                loadPaths: ["src/styles"],
            },
        },
    },
});
