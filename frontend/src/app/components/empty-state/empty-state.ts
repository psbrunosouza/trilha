import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cn } from '../../theme/cn';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  templateUrl: './empty-state.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmptyStateComponent {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly className = input('');

  readonly classes = computed(() =>
    cn('rounded-lg border border-dashed border-[var(--color-border)] bg-[var(--color-input)] p-8 text-center', this.className())
  );
}
