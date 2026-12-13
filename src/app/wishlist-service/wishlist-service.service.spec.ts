import { WishlistService } from './wishlist-service.service';

describe('WishlistService', () => {
  let service: WishlistService;

  beforeEach(() => {
    service = new WishlistService();
  });

  it('starts hidden and empty', () => {
    let shown: boolean | undefined;
    service.showWishlist$.subscribe(value => shown = value);
    expect(shown).toBeFalse();
    expect(service.getWishlistItems()).toEqual([]);
  });

  it('toggles visibility', () => {
    const seen: boolean[] = [];
    service.showWishlist$.subscribe(value => seen.push(value));
    service.toggleWishlist();
    service.toggleWishlist();
    expect(seen).toEqual([false, true, false]);
  });

  it('adds a book once, even when added twice', () => {
    service.addToWishlist('Dune');
    service.addToWishlist('Dune');
    service.addToWishlist('Emma');
    expect(service.getWishlistItems()).toEqual(['Dune', 'Emma']);
  });

  it('removes only the named book', () => {
    service.addToWishlist('Dune');
    service.addToWishlist('Emma');
    service.deleteFromWishlist('Dune');
    expect(service.getWishlistItems()).toEqual(['Emma']);
  });

  it('emits a new array on each change so views update', () => {
    const lists: string[][] = [];
    service.wishlist$.subscribe(list => lists.push(list));
    service.addToWishlist('Dune');
    expect(lists.length).toBe(2);
    expect(lists[0]).not.toBe(lists[1]);
  });
});
