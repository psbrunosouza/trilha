import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LeftRailComponent } from '../../components/left-rail/left-rail';
import { EmptyStateComponent } from '../../components/empty-state/empty-state';
import { SectionPanelComponent } from '../../components/section-panel/section-panel';

@Component({
  selector: 'app-notifications-page',
  standalone: true,
  imports: [LeftRailComponent, SectionPanelComponent, EmptyStateComponent],
  templateUrl: './notifications.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotificationsPageComponent {}
