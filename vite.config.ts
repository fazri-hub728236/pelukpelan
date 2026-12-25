import { defineConfig, type Plugin } from 'vite';
import { createHash } from 'node:crypto';
import { LINKS, ALAMAT } from './src/config';

// Fills the links into the HTML, puts the CSS inside the page (one request less on slow phones)
// and adds a policy that forbids every network connection a script could open.
function halaman(): Plugin {
  return {
    name: 'halaman',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        for (const [k, v] of Object.entries(LINKS)) html = html.replaceAll(`%${k}%`, v);
        html = html.replaceAll('%ALAMAT%', ALAMAT);
        if (!ctx.bundle) return html;
        html = html.replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/g, (m, f) => {
          const a = ctx.bundle![f];
          if (!a || a.type !== 'asset') return m;
          const css = String(a.source).replace(/url\((?:\.\/)?([^)/]+\.(?:woff2|webp))\)/g, 'url(./assets/$1)');
          delete ctx.bundle![f];
          return `<style>${css}</style>`;
        });
        const hash = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
        const csp = `default-src 'none'; script-src 'self' ${hash.join(' ')}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'none'`;
        return html.replace('<!--csp-->', `<meta http-equiv="Content-Security-Policy" content="${csp}">`);
      },
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [halaman()],
  build: { target: 'es2020', modulePreload: false, assetsInlineLimit: 0, cssCodeSplit: false },
});
