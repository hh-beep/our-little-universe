import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MediaUrlService } from '../../core/services/media-url.service';
import { UiButton } from '../../shared/ui-button/ui-button';

@Component({
  selector: 'app-home',
  imports: [RouterLink, UiButton],
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  private readonly mediaUrl = inject(MediaUrlService);

  readonly covers = [
    {
      src: this.mediaUrl.coverUrl({ band: 'deftones', title: 'Private Music' }),
      alt: 'Capa do álbum Private Music, de Deftones',
    },
    {
      src: this.mediaUrl.coverUrl({ band: 'deftones', title: 'Koi No Yokan' }),
      alt: 'Capa do álbum Koi No Yokan, de Deftones',
    },
    {
      src: this.mediaUrl.coverUrl({ band: 'system-of-a-down', title: 'Hypnotize' }),
      alt: 'Capa do álbum Hypnotize, de System of a Down',
    },
  ];
}
