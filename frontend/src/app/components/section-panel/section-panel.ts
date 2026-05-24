import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cn } from '../../theme/cn';

@Component({
  selector: 'app-section-panel',
  standalone: true,
  templateUrl: './section-panel.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SectionPanelComponent {
  readonly title = input.required<string>();
  readonly description = input('');
  readonly className = input('');

  readonly classes = computed(() => cn('surface-card p-5', this.className()));
}
