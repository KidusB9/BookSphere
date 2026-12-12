import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { WishlistService } from '../wishlist-service/wishlist-service.service';

@Component({
  selector: 'app-wishlistlist',
  templateUrl: './wishlistlist.component.html',
  styleUrl: './wishlistlist.component.scss'
})
export class WishlistlistComponent implements OnInit, OnDestroy {
  showWishlist = false;
  wishlist: string[] = [];
  private subscriptions = new Subscription();

  constructor(private wishlistService: WishlistService) { }

  ngOnInit() {
    this.subscriptions.add(
      this.wishlistService.showWishlist$.subscribe(show => this.showWishlist = show)
    );
    this.subscriptions.add(
      this.wishlistService.wishlist$.subscribe((wishlist) => {
        this.wishlist = [...wishlist];
      })
    );
  }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  }

  handleDelete(bookname: string) {
    this.wishlistService.deleteFromWishlist(bookname);
  }
}
