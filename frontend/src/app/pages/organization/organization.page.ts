import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { EmptyStateComponent } from '../../components/empty-state/empty-state';
import { LeftRailComponent } from '../../components/left-rail/left-rail';
import { PageHeaderComponent } from '../../components/page-header/page-header';
import { SearchBarComponent } from '../../components/search-bar/search-bar';
import { SectionPanelComponent } from '../../components/section-panel/section-panel';
import { UiButtonComponent } from '../../components/ui-button/ui-button';

type OrgTab = 'projects' | 'feed';

interface OrgProject {
  id: string;
  name: string;
  description: string | null;
  logo: string | null;
  banner: string | null;
}

interface OrgPublication {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  project: { name: string };
  author: { name: string } | null;
}

interface OrganizationView {
  id: string;
  name: string;
  description: string | null;
  logo: string | null;
  banner: string | null;
  projects: OrgProject[];
}

@Component({
  selector: 'app-organization-page',
  standalone: true,
  imports: [RouterLink, DatePipe, LeftRailComponent, SearchBarComponent, PageHeaderComponent, SectionPanelComponent, EmptyStateComponent, UiButtonComponent],
  templateUrl: './organization.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrganizationPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly http = inject(HttpClient);

  readonly activeTab = signal<OrgTab>('projects');
  readonly loading = signal(true);
  readonly org = signal<OrganizationView | null>(null);
  readonly publications = signal<OrgPublication[]>([]);
  readonly error = signal('');

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');

      if (!id || id === 'new') {
        this.loading.set(false);
        this.error.set('Selecione uma organizacao valida para visualizar o perfil.');
        return;
      }

      this.fetchOrganization(id);
      this.fetchPublications(id);
    });
  }

  setTab(tab: OrgTab): void {
    this.activeTab.set(tab);
  }

  projectInitials(name: string): string {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }

  private fetchOrganization(id: string): void {
    this.loading.set(true);
    this.error.set('');

    this.http
      .get<OrganizationView>(`http://localhost:3000/api/v1/organizations/${id}`)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (organization) => this.org.set(organization),
        error: () => this.error.set('Nao foi possivel carregar os dados da organizacao.')
      });
  }

  private fetchPublications(id: string): void {
    this.http.get<OrgPublication[]>(`http://localhost:3000/api/v1/organizations/${id}/publications`).subscribe({
      next: (items) => this.publications.set(items),
      error: () => this.publications.set([])
    });
  }
}
