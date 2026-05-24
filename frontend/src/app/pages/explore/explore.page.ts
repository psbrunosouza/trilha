import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LeftRailComponent } from '../../components/left-rail/left-rail';
import { SearchBarComponent } from '../../components/search-bar/search-bar';
import { SectionPanelComponent } from '../../components/section-panel/section-panel';
import { EmptyStateComponent } from '../../components/empty-state/empty-state';

@Component({
  selector: 'app-explore-page',
  standalone: true,
  imports: [LeftRailComponent, SearchBarComponent, SectionPanelComponent, EmptyStateComponent],
  templateUrl: './explore.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExplorePageComponent {
  onSearch(_query: string): void {}
}
