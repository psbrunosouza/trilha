import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyStateComponent } from '../../components/empty-state/empty-state';
import { LeftRailComponent } from '../../components/left-rail/left-rail';
import { RichTextEditorComponent } from '../../components/rich-text-editor/rich-text-editor';
import { SearchBarComponent } from '../../components/search-bar/search-bar';
import { SectionPanelComponent } from '../../components/section-panel/section-panel';
import { UiButtonComponent } from '../../components/ui-button/ui-button';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    RouterLink,
    LeftRailComponent,
    SectionPanelComponent,
    EmptyStateComponent,
    UiButtonComponent,
    RichTextEditorComponent,
    SearchBarComponent
  ],
  templateUrl: './home.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomePageComponent {
  onPostDraftChange(_value: string): void {}

  onPostSubmit(_html: string): void {}

  onSearchChange(_value: string): void {}

  onSearch(_query: string): void {}
}
