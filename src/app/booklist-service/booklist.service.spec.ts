import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { BooklistService } from './booklist.service';
import { Book } from '../interfaces/book.interface';

describe('BooklistService', () => {
  let service: BooklistService;
  let http: HttpTestingController;
  let latest: Book[] = [];

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
  });

  // The service starts its debounced search stream when created, so create it
  // inside each fakeAsync test and let the initial empty search settle.
  function setup() {
    service = TestBed.inject(BooklistService);
    http = TestBed.inject(HttpTestingController);
    service.getBookList().subscribe(books => latest = books);
    tick(300);
  }

  afterEach(() => http.verify());

  it('maps Google Books results to books', fakeAsync(() => {
    setup();
    service.triggerSearch('dune');
    tick(300);
    const req = http.expectOne('https://www.googleapis.com/books/v1/volumes?q=dune');
    req.flush({
      kind: 'books#volumes',
      totalItems: 1,
      items: [{
        volumeInfo: {
          title: 'Dune', authors: ['Frank Herbert', 'Brian Herbert'], publisher: 'Ace',
          publishedDate: '1965', description: 'Spice', imageLinks: { smallThumbnail: 'cover.jpg' }
        }
      }]
    });
    expect(latest).toEqual([{
      title: 'Dune', author: 'Frank Herbert, Brian Herbert', publisher: 'Ace',
      publishdate: '1965', description: 'Spice', imglink: 'cover.jpg'
    }]);
  }));

  it('waits for typing to pause and skips repeated terms', fakeAsync(() => {
    setup();
    service.triggerSearch('du');
    tick(100);
    service.triggerSearch('dune');
    tick(300);
    http.expectOne(req => req.url.endsWith('q=dune')).flush({ totalItems: 0 });
    service.triggerSearch(' dune ');
    tick(300);
    http.expectNone(() => true);
  }));

  it('clears results for an empty search without a request', fakeAsync(() => {
    setup();
    service.triggerSearch('dune');
    tick(300);
    http.expectOne(() => true).flush({ totalItems: 1, items: [{ volumeInfo: { title: 'Dune' } }] });
    service.triggerSearch('   ');
    tick(300);
    expect(latest).toEqual([]);
  }));

  it('shows no results after a failed request and keeps searching', fakeAsync(() => {
    setup();
    service.triggerSearch('dune');
    tick(300);
    http.expectOne(() => true).flush('down', { status: 500, statusText: 'Server Error' });
    expect(latest).toEqual([]);
    service.triggerSearch('emma');
    tick(300);
    http.expectOne(req => req.url.endsWith('q=emma')).flush({ totalItems: 1, items: [{ volumeInfo: { title: 'Emma' } }] });
    expect(latest.map(b => b.title)).toEqual(['Emma']);
  }));
});
