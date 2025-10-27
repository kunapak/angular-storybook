import { Component, signal } from '@angular/core';
import { Typography } from './components/DesignSystem/components/basic/typography/typography';

@Component({
  selector: 'app-root',
  imports: [Typography],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular20-storybook8-full');
}
