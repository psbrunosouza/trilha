import { FeedStore } from './feed.store';

describe('FeedStore', () => {
  it('should start empty', () => {
    const store = new FeedStore();
    expect(store.total()).toBe(0);
  });

  it('should add item', () => {
    const store = new FeedStore();
    store.add({
      id: '1',
      title: 'Item',
      type: 'Atividade',
      author: 'Teste',
      createdAt: new Date().toISOString()
    });

    expect(store.total()).toBe(1);
    expect(store.items()[0].title).toBe('Item');
  });
});
