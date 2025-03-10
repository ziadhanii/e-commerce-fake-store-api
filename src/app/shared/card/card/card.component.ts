import { NotificationsService } from './../../../core/service/Notifications.service';
import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';
import { IProduct } from '../../../core/interface/Product/IProduct';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CartService } from '../../../core/service/cart.service';

@Component({
  selector: 'app-card',
  imports: [NgClass, RouterLink, ButtonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input({ required: true }) isSmallCard: boolean = false;
  @Input({ required: true }) products!: IProduct[];
  isAddedToCart: boolean = false;

  constructor(
    private cartService: CartService,
    private notificationsService: NotificationsService) { }
  addToCart(productId: string) {
    const userId = localStorage.getItem('token') ?? '';
    this.cartService.addToCart({ userId, productId }).subscribe({
      next: (data) => {
        this.notificationsService.showSuccess('Success', data.message);
        this.cartService.countOfCart.next(data.cart.length);
        this.isAddedToCart = true;
        const storedCart = localStorage.getItem('cartState');
        const cartState = storedCart ? JSON.parse(storedCart) : {};
        cartState[productId] = true;
        localStorage.setItem('cartState', JSON.stringify(cartState));
      }
    });
  }
}
