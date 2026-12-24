import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MediaUrlService } from '../../core/services/media-url.service';
import { UiButton } from '../../shared/ui-button/ui-button';
import { UiCard } from '../../shared/ui-card/ui-card';

interface PaletteSwatch {
  readonly variable: string;
  readonly hex: string;
  readonly name: string;
}

@Component({
  selector: 'app-design-system',
  imports: [RouterLink, UiButton, UiCard],
  styleUrl: './design-system.scss',
  templateUrl: './design-system.html',
})
export class DesignSystem {
  private readonly mediaUrl = inject(MediaUrlService);

  readonly cover = this.mediaUrl.coverUrl({ band: 'deftones', title: 'Private Music' });

  readonly palette: readonly PaletteSwatch[] = [
    { variable: '--color-charcoal', hex: '#171318', name: 'Preto carvão' },
    { variable: '--color-mauve', hex: '#594957', name: 'Roxo acinzentado' },
    { variable: '--color-rose', hex: '#A58D9C', name: 'Rosa envelhecido' },
    { variable: '--color-moss', hex: '#777F68', name: 'Verde musgo' },
    { variable: '--color-ivory', hex: '#D4CBCD', name: 'Branco envelhecido' },
  ];
}
