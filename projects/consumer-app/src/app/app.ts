import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TwCard } from 'hxb-design-library';

@Component({
  selector: 'app-root',
  imports: [TwCard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('consumer-app');
}
