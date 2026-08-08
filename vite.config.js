import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

const brainDir = '/Users/aadithyar/.gemini/antigravity-ide/brain/9b54622b-f653-40d5-a59e-2d08d6addf8f';

const serveBrainAssetsPlugin = () => ({
  name: 'serve-brain-assets',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url === '/second-avatar.png') {
        const file = path.join(brainDir, 'aadithya_cutout_avatar_1786190778847.png');
        if (fs.existsSync(file)) {
          res.setHeader('Content-Type', 'image/png');
          return fs.createReadStream(file).pipe(res);
        }
      }
      if (req.url === '/my-avatar.png') {
        const file = path.join(brainDir, 'aadithya_avatar_yellow_1786189808548.png');
        if (fs.existsSync(file)) {
          res.setHeader('Content-Type', 'image/png');
          return fs.createReadStream(file).pipe(res);
        }
      }
      if (req.url === '/my-portrait.png') {
        const file = path.join(brainDir, 'media__1786191066371.jpg');
        if (fs.existsSync(file)) {
          res.setHeader('Content-Type', 'image/jpeg');
          return fs.createReadStream(file).pipe(res);
        }
      }
      next();
    });
  }
});

export default defineConfig({
  base: '/Portfolio-new/',
  plugins: [react(), serveBrainAssetsPlugin()],
  server: {
    port: 3000,
    open: true,
  },
});
