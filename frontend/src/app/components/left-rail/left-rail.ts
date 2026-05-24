import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideBell,
  LucideBuilding2,
  LucideCompass,
  LucideHome,
  LucideLogOut,
  LucideUser
} from '@lucide/angular';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-left-rail',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideHome, LucideBuilding2, LucideCompass, LucideBell, LucideUser, LucideLogOut],
  templateUrl: './left-rail.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LeftRailComponent {
  private readonly authService = inject(AuthService);
  readonly user = this.authService.currentUser;

  logout(): void {
    this.authService.logout();
  }

  userInitials(): string {
    const name = this.user()?.name;
    const email = this.user()?.email;

    if (name?.trim()) {
      const parts = name.trim().split(/\s+/).slice(0, 2);
      return parts.map((part) => part.charAt(0).toUpperCase()).join('');
    }

    if (email?.trim()) {
      return email.charAt(0).toUpperCase();
    }

    return 'U';
  }
}
