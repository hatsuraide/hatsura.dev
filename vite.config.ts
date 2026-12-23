import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { contactApi, icons, markdown } from './vite-plugins.ts';

export default defineConfig({
  plugins: [react(), tailwindcss(), icons(), markdown(), contactApi()],
  define: { 'import.meta.env.VITE_BUILD_YEAR': JSON.stringify(String(new Date().getFullYear())) },
  server: { port: 3000 },
  preview: { port: 3000 },
});
