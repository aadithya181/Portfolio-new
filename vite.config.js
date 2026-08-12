import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  base: '/Portfolio-new/',
  plugins: [react()],
  server: {
    port: 3000,
    open: false,
  },
});
