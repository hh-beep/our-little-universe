import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-card',
  styleUrl: './ui-card.scss',
  templateUrl: './ui-card.html',
})
export class UiCard {
  readonly interactive = input(false);
  readonly ratio = input<'square' | 'portrait'>('square');
}
