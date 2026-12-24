import { InjectionToken } from '@angular/core';

/**
 * Configuração centralizada das URLs de mídia.
 * Capas e áudios ficam em um repositório separado e são servidos via raw do GitHub.
 */
export interface MediaConfig {
  readonly baseUrl: string;
  readonly coverPathTemplate: string;
  readonly audioPathTemplate: string;
  /** Prefixo reservado para fotografias, esculturas e elementos botânicos. */
  readonly imagesPrefix: string;
}

export const DEFAULT_MEDIA_CONFIG: MediaConfig = {
  baseUrl: 'https://raw.githubusercontent.com/hh-beep/our-little-universe-assets/main',
  coverPathTemplate: 'covers/{band}/{album}.png',
  audioPathTemplate: 'audio/{band}/{album}/{track}.mp3',
  imagesPrefix: 'images',
};

export const MEDIA_CONFIG = new InjectionToken<MediaConfig>('MEDIA_CONFIG', {
  providedIn: 'root',
  factory: () => DEFAULT_MEDIA_CONFIG,
});
