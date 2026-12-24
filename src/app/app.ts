import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UiNav } from './shared/ui-nav/ui-nav';

@Component({
  imports: [RouterOutlet, UiNav],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
