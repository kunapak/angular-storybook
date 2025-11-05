import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output, Signal } from '@angular/core';
import { IIconColor, IIconSize } from '../../../interfaces/elements';
import { iconSizeClass, imagenIconSizeClass } from './library';
import {
  textColorClasses,
  iconSizeClasses,
  imageColorClassesSvg,
} from '../../../common/propsStyle';

@Component({
  selector: 'ds-icon',
  imports: [CommonModule],
  template: `
    @if (!isImageUrl()) {
      <i
        [ngClass]="[
          cssClasses(),
          iconSizeClass[size()],
          textColorClasses[color()],
          iconClasses(),
          iconStyles(),
        ]"
        aria-hidden="true"
        (click)="handleClick()"
      ></i>
    } @else {
      <img
        [ngClass]="[
          'w-6 icon-blue',
          cssClasses(),
          imageColorClassesSvg[color()],
          imagenIconSizeClass[size()],
        ]"
        [src]="name()"
        alt="icon image"
        aria-hidden="true"
        (click)="handleClick()"
      />
    }
  `,
  styleUrls: ['./icon.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  // Expose imported constants for template access
  protected readonly iconSizeClass = iconSizeClass;
  protected readonly imagenIconSizeClass = imagenIconSizeClass;
  protected readonly textColorClasses = textColorClasses;
  protected readonly imageColorClassesSvg = imageColorClassesSvg;

  name = input.required<string>();
  iconStyles = input<string>();
  prefix = input<string>('las');
  color = input<IIconColor>('primary');
  size = input<IIconSize>('default');
  rotate = input<number>(0);
  class = input<string>('');
  iconClick = output<void>();

  handleClick() {
    this.iconClick.emit();
  }

  cssClasses: Signal<string> = computed(() => {
    const result = [this.class(), iconSizeClasses[this.size()]];

    if (this.rotate()) {
      result.push(`transform la-rotate-${this.rotate()}`);
    }
    return result.join(' ');
  });

  isImageUrl: Signal<boolean | null> = computed((): boolean | null => {
    return this.name ? this.name().endsWith('.svg') : false;
  });

  iconClasses: Signal<string> = computed(() => `${this.prefix()} la-${this.name()}`);
}
