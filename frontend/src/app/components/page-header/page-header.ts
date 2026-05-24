import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cn } from '../../theme/cn';

@Component({
  selector: 'app-page-header',
  standalone: true,
  templateUrl: './page-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PageHeaderComponent {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly description = input('');
  readonly className = input('');

  readonly classes = computed(() => cn('flex flex-col gap-2', this.className()));
}
