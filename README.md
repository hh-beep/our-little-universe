# Our Little Universe

Website pessoal em Angular 22 (frontend puro), com foco em uma experiência musical e romântica.

## Estrutura

- `src/app/core/config/media.config.ts` — URLs base e templates de capas/áudios (`MEDIA_CONFIG`).
- `src/app/core/models/` — modelos `Album` e `Track`.
- `src/app/core/services/` — `MediaUrlService`, `AudioPlayerService` (HTML Audio API) e `StorageService` (LocalStorage).
- `src/app/features/` — `home`, `playlist`, `memories`, `about-us` e `not-found`.
- `.github/workflows/deploy.yml` — build e publicação no GitHub Pages (`https://hh-beep.github.io/our-little-universe/`).

## Desenvolvimento

```bash
npm install
npm start
npm run build
```

## Mídia

Capas e áudios são servidos via raw do repositório separado `hh-beep/our-little-universe-assets` (branch `main`), configurado em `src/app/core/config/media.config.ts`:

- Capas: `covers/{band}/{album}.png`
- Áudios: `audio/{band}/{album}/{track}.mp3`

## Rotas e publicação

O Router usa `HashLocationStrategy` (rotas `#/playlist`, `#/memories`, `#/about-us`), adequado ao GitHub Pages sem fallback de servidor. Rotas desconhecidas caem na página `not-found`, que redireciona para `#/` após 1 segundo.
