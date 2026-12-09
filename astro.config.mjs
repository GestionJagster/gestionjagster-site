// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://gestionjagster.com',
  // Adresses propres : /confidentialite au lieu de /confidentialite.html
  build: { format: 'directory' },
});
