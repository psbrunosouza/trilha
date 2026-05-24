import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { LucideSearch } from '@lucide/angular';
import { ControlGroupComponent } from '../control-group/control-group';
import { cn } from '../../theme/cn';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [LucideSearch, ControlGroupComponent],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchBarComponent {
  readonly placeholder = input('Buscar por perfis, organizacoes, projetos...');
  readonly className = input('');
  readonly disabled = input(false);

  readonly valueChange = output<string>();
  readonly searched = output<string>();

  readonly value = signal('');
  readonly wrapperClass = computed(() => cn('relative w-full', this.className()));

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
    this.valueChange.emit(target.value);
  }

  onSubmit(): void {
    this.searched.emit(this.value().trim());
  }
}
