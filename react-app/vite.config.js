import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import eslint from "vite-plugin-eslint";
import tailwindcss from "@tailwindcss/vite";
// import removeConsole from 'vite-plugin-remove-console';
// import dotenv from 'dotenv';

// dotenv.config();

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    return {
        plugins: [
            react(),
            eslint({
                failOnError: true, // Stop the dev server on ESLint error
                failOnWarning: false, // Optional: You can enable this for warnings too
            }),
            tailwindcss(),
            // removeConsole() // remove all console.* in production
        ],
        define: {
            "process.env": {}, // Empty object to avoid errors
        },
        server: {
            host: '0.0.0.0',
            port: 3000,
            strictPort: true,
            allowedHosts: [
                'testvr.tnpdigitallab.com',
                'uat.valuerace.com',
                'valuerace.com'
            ],
        },
        build: {
            sourcemap: false,
            emptyOutDir: true,
            outDir: `dist/${mode}`,
            minify: "terser",
            terserOptions: {
                compress: {
                    drop_console: true, // 👈 removes console.*
                    drop_debugger: true, // 👈 removes debugger;
                },
            },
            rollupOptions: {
                output: {
                    entryFileNames: "[name].js", // if want extension: entryFileNames:"[name].js",
                    assetFileNames: "[name].[ext]",
                },
            },
        },
    };
});
