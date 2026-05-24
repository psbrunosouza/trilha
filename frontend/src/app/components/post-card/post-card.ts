import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cn } from '../../theme/cn';

export interface PostCardData {
  id: string;
  title: string;
  content: string;
  type: string;
  origin: string;
  author: string;
  project: string;
  createdAt: string;
  references: string[];
}

@Component({
  selector: 'app-post-card',
  standalone: true,
  templateUrl: './post-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PostCardComponent {
  readonly post = input.required<PostCardData>();
  readonly className = input('');

  readonly classes = computed(() => cn('surface-card p-5', this.className()));
}
