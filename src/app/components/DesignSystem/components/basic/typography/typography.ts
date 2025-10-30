import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  ContentChild,
  input,
  OnInit,
  signal,
  TemplateRef,
} from '@angular/core';
import generateUniqueId from '../../../utils/generateUniqueId';
import { ILinkVariant } from '../../navigation/link/interface';
import { variantTypographyClasses } from '../../navigation/link/library';
import { elements } from './data';
import { DsElementNameType } from './interfaces';
import { SafeHtmlPipePipe } from '../../../pipes/safe-html-pipe-pipe';

@Component({
  selector: 'ds-typography',
  imports: [CommonModule, SafeHtmlPipePipe],
  templateUrl: './typography.html',
  // styleUrl: './typography.css',
})
export class Typography implements OnInit {
  variantTypographyClassesLocal = variantTypographyClasses;
  text = input<string>('Default text');
  variant = input<DsElementNameType>('p');
  id = input<string | undefined>();
  color = input<ILinkVariant>('dark');
  class = input<string>('');
  uniqueID = signal<string>('');

  ngOnInit(): void {
    this.uniqueID.set(generateUniqueId('typography'));
  }

  element = computed(() => {
    const el = elements.find((el) => el.name === this.variant());
    if (el) {
      return {
        ...el,
        name: el.name as DsElementNameType,
      };
    }
    throw new Error('Element not found');
  });

  filterClassComp = computed(() => `${this.class()} ${variantTypographyClasses[this.color()]}`);
  isHtml = computed(() => /<\/?[a-z][\s\S]*>/i.test(this.text()?.trim()));

  @ContentChild(TemplateRef) projectedContent?: TemplateRef<unknown>;
  hasDefaultSlot = computed(() => !!this.projectedContent);
}
