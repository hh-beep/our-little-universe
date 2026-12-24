import { Component, DestroyRef, inject } from '@angular/core';
import { Router } from '@angular/router';

const REDIRECT_DELAY_MS = 1000;

@Component({
  selector: 'app-not-found',
  styleUrl: './not-found.scss',
  templateUrl: './not-found.html',
})
export class NotFound {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    const timeoutId = setTimeout(() => {
      void this.router.navigateByUrl('/');
    }, REDIRECT_DELAY_MS);

    this.destroyRef.onDestroy(() => clearTimeout(timeoutId));
  }
}
