import { Injectable, signal } from '@angular/core';

/** Base para reprodução via HTML Audio API; sem estado de playlist nesta etapa. */
@Injectable({ providedIn: 'root' })
export class AudioPlayerService {
  private readonly audio = new Audio();

  readonly isPlaying = signal(false);
  readonly currentTime = signal(0);
  readonly duration = signal(0);

  constructor() {
    this.audio.addEventListener('play', () => this.isPlaying.set(true));
    this.audio.addEventListener('pause', () => this.isPlaying.set(false));
    this.audio.addEventListener('ended', () => this.isPlaying.set(false));
    this.audio.addEventListener('timeupdate', () => this.currentTime.set(this.audio.currentTime));
    this.audio.addEventListener('loadedmetadata', () => this.duration.set(this.audio.duration ?? 0));
  }

  load(url: string): void {
    this.audio.src = url;
    this.audio.load();
  }

  play(): Promise<void> {
    return this.audio.play();
  }

  pause(): void {
    this.audio.pause();
  }

  seek(seconds: number): void {
    this.audio.currentTime = seconds;
  }
}
