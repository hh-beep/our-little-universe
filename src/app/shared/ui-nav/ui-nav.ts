import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  readonly index: string;
  readonly label: string;
  readonly path: string;
}

@Component({
  selector: 'app-ui-nav',
  imports: [RouterLink, RouterLinkActive],
  styleUrl: './ui-nav.scss',
  templateUrl: './ui-nav.html',
})
export class UiNav {
  readonly items: readonly NavItem[] = [
    { index: '01', label: 'Home', path: '/' },
    { index: '02', label: 'Playlist', path: '/playlist' },
    { index: '03', label: 'Memories', path: '/memories' },
    { index: '04', label: 'About Us', path: '/about-us' },
    { index: '05', label: 'System', path: '/design-system' },
  ];
}
