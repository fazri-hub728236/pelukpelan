# Peluk Pelan

The one-page website of **Peluk Pelan**, an Indonesian self-healing animation channel. The page is one continuous scene: the scroll position is the time of night, and it slowly becomes morning.

Live: https://fazri-hub728236.github.io/pelukpelan/

## Run and build

```
npm install
npm run dev
npm run build
```

`dist/` is fully static and uses relative paths, so it works at any address. The live site is the content of `dist/` on the branch `gh-pages`; the source is on `main`.

## Where things are

- `src/config.ts`: every link, and the public address used for the preview image
- `index.html`: all texts (they also work without JavaScript)
- `src/adegan/`: the six scenes
- `src/tokoh.ts`: the character (joints, face, poses); `src/tangan.ts`: hands and feet
- `src/langit.ts`, `partikel.ts`, `suara.ts`: sky, lights, sound (Web Audio, no sound files)
- `alat/`: small tools for the pictures, icons and screenshots. `buat-tangan.cjs` needs the repository `masih-diulang-terus` in the git-ignored folder `referensi/`

## Privacy

No tracking, no cookies, no storage, no backend. The thought written in scene 3 stays in the page and is cleared after the flight. The page's security policy (`connect-src 'none'`) blocks scripts from opening any connection.

## Credits

Fonts: Quicksand and Atkinson Hyperlegible (SIL Open Font License). Animation: GSAP. The drawings and the character are original work for Peluk Pelan. The logos of YouTube, Instagram, TikTok and Saweria belong to their owners; the shapes come from Simple Icons and, for Saweria, from saweria.co.
