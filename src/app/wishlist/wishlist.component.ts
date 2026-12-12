import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { WishlistService } from '../wishlist-service/wishlist-service.service';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.scss']
})
export class WishlistComponent implements OnInit, OnDestroy {
  showWishlist = false;
  wishlistItems: string[] = [];
  private subscription: Subscription | undefined;

  constructor(private wishlistService: WishlistService) { }

  ngOnInit() {
    // Follow the wishlist, so books added while it is open show up straight away
    this.subscription = this.wishlistService.wishlist$.subscribe(items => this.wishlistItems = items);
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  handleOnClick() {
    this.showWishlist = !this.showWishlist;
  }
}
