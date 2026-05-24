import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyStateComponent } from '../../components/empty-state/empty-state';
import { LeftRailComponent } from '../../components/left-rail/left-rail';
import { PageHeaderComponent } from '../../components/page-header/page-header';
import { SearchBarComponent } from '../../components/search-bar/search-bar';
import { SectionPanelComponent } from '../../components/section-panel/section-panel';
import { UiButtonComponent } from '../../components/ui-button/ui-button';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [LeftRailComponent, SearchBarComponent, PageHeaderComponent, SectionPanelComponent, EmptyStateComponent, UiButtonComponent],
  templateUrl: './profile.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfilePageComponent {}
