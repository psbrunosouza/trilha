import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { buttonVariants, type ButtonSize, type ButtonVariant } from '../../theme/button.variants';
import { cn } from '../../theme/cn';

@Component({
  selector: 'app-ui-button',
  standalone: true,
  templateUrl: './ui-button.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UiButtonComponent {
  readonly label = input.required<string>();
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly disabled = input(false);
  readonly className = input<string>('');
  readonly buttonType = input<'button' | 'submit' | 'reset'>('button');

  readonly pressed = output<void>();

  readonly classes = computed(() =>
    cn(buttonVariants({ variant: this.variant(), size: this.size() }), this.className())
  );

  onPress(): void {
    if (this.disabled()) {
      return;
    }

    this.pressed.emit();
  }
}
