import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { EmptyStateComponent } from '../../components/empty-state/empty-state';
import { LeftRailComponent } from '../../components/left-rail/left-rail';
import { SearchBarComponent } from '../../components/search-bar/search-bar';
import { SectionPanelComponent } from '../../components/section-panel/section-panel';

interface OrganizationListItem {
  id: string;
  name: string;
  description: string | null;
  logo: string | null;
  banner: string | null;
  projects: Array<{ id: string }>;
}

@Component({
  selector: 'app-organizations-page',
  standalone: true,
  imports: [RouterLink, LeftRailComponent, SearchBarComponent, SectionPanelComponent, EmptyStateComponent],
  templateUrl: './organizations.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrganizationsPageComponent {
  private readonly http = inject(HttpClient);

  readonly loading = signal(true);
  readonly error = signal('');
  readonly organizations = signal<OrganizationListItem[]>([]);

  constructor() {
    this.loadOrganizations();
  }

  initials(name: string): string {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }

  private loadOrganizations(): void {
    this.loading.set(true);
    this.error.set('');

    this.http
      .get<OrganizationListItem[]>('http://localhost:3000/api/v1/organizations')
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (items) => this.organizations.set(items),
        error: () => this.error.set('Nao foi possivel carregar as organizacoes associadas.')
      });
  }
}
