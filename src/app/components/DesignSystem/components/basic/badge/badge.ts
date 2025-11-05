import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { predefinedClasses } from '../../../common/propsStyle';

@Component({
  selector: 'ds-badge',
  imports: [],
  template: `<p>badge works!</p>`,
  styleUrl: './badge.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Badge {
  icon = input.required<string>();
  value = input.required<number>();
  class = input<string>();

  filterClassComp = computed<string>(() => {
    const customClass = this.class();
    return customClass ? `${predefinedClasses} ${customClass}` : `${predefinedClasses}`;
  });
}
