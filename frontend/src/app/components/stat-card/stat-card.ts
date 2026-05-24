import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cn } from '../../theme/cn';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  templateUrl: './stat-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly hint = input('');
  readonly className = input('');

  readonly classes = computed(() => cn('surface-card p-4', this.className()));
}
