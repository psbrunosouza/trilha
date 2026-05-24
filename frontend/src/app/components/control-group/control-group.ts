import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';
import { cn } from '../../theme/cn';

@Component({
  selector: 'app-control-group',
  standalone: true,
  templateUrl: './control-group.html',
  styleUrl: './control-group.css',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ControlGroupComponent {
  readonly className = input('');
  readonly direction = input<'row' | 'column'>('row');
  readonly fullWidth = input(true);

  readonly classes = computed(() =>
    cn(
      'control-group',
      this.direction() === 'row' ? 'control-group--row' : 'control-group--column',
      this.fullWidth() ? 'w-full' : '',
      this.className()
    )
  );
}
