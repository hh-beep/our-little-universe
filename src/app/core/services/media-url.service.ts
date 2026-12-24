import { Injectable, inject } from '@angular/core';
import { MEDIA_CONFIG } from '../config/media.config';
import { Album, Track } from '../models/music.model';

@Injectable({ providedIn: 'root' })
export class MediaUrlService {
  private readonly config = inject(MEDIA_CONFIG);

  coverUrl(album: Album): string {
    return this.resolve(this.config.coverPathTemplate, {
      band: album.band,
      album: album.title,
    });
  }

  audioUrl(track: Track): string {
    return this.resolve(this.config.audioPathTemplate, {
      band: track.album.band,
      album: track.album.title,
      track: track.title,
    });
  }

  /** Monta a URL de uma imagem visual (ex.: 'photos/me.jpg') no repositório de assets. */
  imageUrl(path: string): string {
    const base = this.config.baseUrl.replace(/\/+$/, '');
    const prefix = this.config.imagesPrefix.replace(/^\/+|\/+$/g, '');
    const segments = path.replace(/^\/+/, '').split('/').map(encodeURIComponent).join('/');

    return `${base}/${prefix}/${segments}`;
  }

  private resolve(template: string, params: Record<string, string>): string {
    const path = template.replace(/\{(\w+)\}/g, (_match, key: string) =>
      encodeURIComponent(params[key] ?? ''),
    );

    return `${this.config.baseUrl.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
  }
}
