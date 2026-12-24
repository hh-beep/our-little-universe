import { Directive, input } from '@angular/core';

export type UiButtonVariant = 'primary' | 'ghost' | 'quiet';
export type UiButtonSize = 'sm' | 'md';

/** Aplicável a <button> e <a> (inclusive com routerLink), mantendo um único padrão visual. */
@Directive({
  selector: '[uiButton]',
  host: {
    '[class.ui-button]': 'true',
    '[class.ui-button--primary]': 'variant() === "primary"',
    '[class.ui-button--ghost]': 'variant() === "ghost"',
    '[class.ui-button--quiet]': 'variant() === "quiet"',
    '[class.ui-button--sm]': 'size() === "sm"',
  },
})
export class UiButton {
  readonly variant = input<UiButtonVariant>('ghost');
  readonly size = input<UiButtonSize>('md');
}
