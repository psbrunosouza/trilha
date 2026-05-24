import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { EmptyStateComponent } from '../../components/empty-state/empty-state';
import { LeftRailComponent } from '../../components/left-rail/left-rail';
import { PageHeaderComponent } from '../../components/page-header/page-header';
import { SearchBarComponent } from '../../components/search-bar/search-bar';
import { SectionPanelComponent } from '../../components/section-panel/section-panel';
import { UiButtonComponent } from '../../components/ui-button/ui-button';

type ProjectTab = 'feed' | 'tasks' | 'fragments' | 'participants';

@Component({
  selector: 'app-project-page',
  standalone: true,
  imports: [LeftRailComponent, SearchBarComponent, PageHeaderComponent, SectionPanelComponent, EmptyStateComponent, UiButtonComponent],
  templateUrl: './project.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectPageComponent {
  readonly activeTab = signal<ProjectTab>('feed');
  readonly tabs: Array<{ id: ProjectTab; label: string }> = [
    { id: 'feed', label: 'Feed' },
    { id: 'tasks', label: 'Tarefas' },
    { id: 'fragments', label: 'Fragmentos' },
    { id: 'participants', label: 'Participantes' }
  ];

  readonly title = computed(() => this.tabs.find((tab) => tab.id === this.activeTab())?.label ?? 'Feed');

  setTab(tab: ProjectTab): void {
    this.activeTab.set(tab);
  }
}
