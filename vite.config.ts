import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        host: '0.0.0.0', // Allow connections from any IP (needed for Docker)
        port: 5173,
        watch: {
            usePolling: true, // Enable polling for file changes in Docker
        },
        proxy: {
            '/api': {
                target: process.env.VITE_API_URL || 'http://autopilot-worker:8000',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api/, '')
            }
        }
    }
})
