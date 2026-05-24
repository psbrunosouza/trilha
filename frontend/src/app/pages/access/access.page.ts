import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LucideLogIn } from '@lucide/angular';
import { finalize } from 'rxjs';
import { AuthService } from '../../auth/auth.service';
import { UiButtonComponent } from '../../components/ui-button/ui-button';

type AccessMode = 'login' | 'signup' | 'recover' | 'confirm';

@Component({
  selector: 'app-access-page',
  standalone: true,
  imports: [FormsModule, RouterLink, UiButtonComponent, LucideLogIn],
  templateUrl: './access.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccessPageComponent {
  readonly mode = signal<AccessMode>('login');
  readonly loading = signal(false);
  readonly error = signal('');
  readonly form = signal({
    name: '',
    username: '',
    email: '',
    password: ''
  });

  constructor(private readonly authService: AuthService) {}

  setMode(mode: AccessMode): void {
    this.error.set('');
    this.mode.set(mode);
  }

  submit(): void {
    this.error.set('');

    if (this.mode() === 'recover' || this.mode() === 'confirm') {
      this.error.set('Fluxo aguardando endpoint backend especifico.');
      return;
    }

    this.loading.set(true);
    const payload = this.form();
    const request =
      this.mode() === 'signup'
        ? this.authService.signup(payload)
        : this.authService.login({ email: payload.email, password: payload.password });

    request.pipe(finalize(() => this.loading.set(false))).subscribe({
      next: () => {
        window.location.href = '/feed';
      },
      error: () => {
        this.error.set('Nao foi possivel autenticar com os dados informados.');
      }
    });
  }
}
