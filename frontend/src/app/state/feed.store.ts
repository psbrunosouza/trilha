import { Injectable, computed, signal } from '@angular/core';

export type FeedItemType = 'Atualizacao' | 'Ideia' | 'Decisao' | 'Pergunta' | 'Aviso' | 'Atividade';

export interface FeedItem {
  id: string;
  title: string;
  type: FeedItemType;
  author: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class FeedStore {
  private readonly _items = signal<FeedItem[]>([]);

  readonly items = this._items.asReadonly();
  readonly total = computed(() => this._items().length);

  add(item: FeedItem): void {
    this._items.update((current) => [item, ...current]);
  }

  seed(items: FeedItem[]): void {
    this._items.set(items);
  }
}
