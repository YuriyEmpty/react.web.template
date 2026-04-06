/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 17.11.2025
 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [
        react()
    ],
    publicDir: "public",
    build: {
        outDir: "build"
    },
    server: {
        host: "localhost",
        port: 8080
    },
    resolve: {
        extensions: [ ".ts", ".tsx", ".js" ]
    }
})