import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const isInsideDocker = process.env.HOST === '0.0.0.0';
const proxyTarget = process.env.VITE_PROXY_TARGET || (isInsideDocker ? 'http://gateway:8000' : 'http://localhost:8080');
const authProxyTarget = process.env.VITE_AUTH_PROXY_TARGET || proxyTarget;
const catalogProxy = process.env.VITE_CATALOG_PROXY_TARGET
  ? {
      '/api/catalog': {
        target: process.env.VITE_CATALOG_PROXY_TARGET,
        changeOrigin: true,
        rewrite: (path: string) => path.replace(/^\/api\/catalog/, ''),
      },
    }
  : {};
const patientProxy = process.env.VITE_PATIENT_PROXY_TARGET
  ? {
      '/api/patients': {
        target: process.env.VITE_PATIENT_PROXY_TARGET,
        changeOrigin: true,
        rewrite: (path: string) => path.replace(/^\/api\/patients/, '/patients'),
      },
    }
  : {};

// Opt-in, loopback-only demo bridge. No credential is exposed to browser code.
const predictionDemoProxy = process.env.VITE_PREDICTION_DEMO === 'true' && process.env.PREDICTION_INTERNAL_TOKEN
  ? {
      '/__prediction-demo': {
        target: 'http://127.0.0.1:5019',
        changeOrigin: true,
        headers: { 'X-Prediction-Token': process.env.PREDICTION_INTERNAL_TOKEN },
        rewrite: (path: string) => path.replace(/^\/__prediction-demo/, ''),
      },
    }
  : {};

export default defineConfig({
  plugins: [react(), {
    name: 'local-prediction-demo',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (!request.url?.startsWith('/__prediction-demo')) return next();
        const remote = request.socket.remoteAddress;
        const local = remote === '127.0.0.1' || remote === '::1' || remote === '::ffff:127.0.0.1';
        const endpoint = request.url.split('?')[0];
        const allowed = (endpoint === '/__prediction-demo/model' && request.method === 'GET')
          || (endpoint === '/__prediction-demo/predict' && request.method === 'POST');
        if (!local || !allowed || !process.env.PREDICTION_INTERNAL_TOKEN || process.env.VITE_PREDICTION_DEMO !== 'true') {
          response.statusCode = 403;
          response.end('Demo is available only on the local development server.');
          return;
        }
        next();
      });
    },
  }],
  server: {
    port: 3000,
    proxy: {
      ...predictionDemoProxy,
      ...patientProxy,
      ...catalogProxy,
      '/api': {
        target: proxyTarget,
        changeOrigin: true,
      },
      '/auth': {
        target: authProxyTarget,
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: 3000,
    proxy: {
      ...patientProxy,
      ...catalogProxy,
      '/api': {
        target: proxyTarget,
        changeOrigin: true,
      },
      '/auth': {
        target: authProxyTarget,
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    globals: true,
  },
});
