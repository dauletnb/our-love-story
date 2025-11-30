import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { ghPages } from 'vite-plugin-gh-pages';

export default defineConfig({
  // так как у тебя "name": "our-love-story" в package.json,
  // plugin сам поймёт base = "/our-love-story/"
  // base можно НЕ указывать, но если хочешь явно:
  // base: '/our-love-story/',
  plugins: [react(), ghPages()],
});
