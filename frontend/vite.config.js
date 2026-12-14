import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const { API_TARGET } = loadEnv(mode, process.cwd(), 'API_');
    const proxy = {
        '/api': {
            target: API_TARGET || 'http://localhost:3000',
            rewrite: path => path.replace(/^\/api/, ''),
        },
    };
    return { plugins: [react()], server: { proxy }, preview: { proxy } };
});
