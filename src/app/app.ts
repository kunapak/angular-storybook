import { Component, signal } from '@angular/core';
import { Icon } from './components/DesignSystem/components/basic/icon/icon';

@Component({
  selector: 'ds-root',
  imports: [Icon],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular20-storybook8-full');
}
