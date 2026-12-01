import { defineConfig } from 'astro/config';

// Static output. No adapter, no server runtime: the whole site is plain HTML,
// CSS and a few compressed images, which is what makes it cheap to host and
// quick on a phone in low bandwidth.
export default defineConfig({
  site: 'https://goldendestiny.ac.ug',
  build: {
    inlineStylesheets: 'auto',
  },
  devToolbar: {
    enabled: false,
  },
});
