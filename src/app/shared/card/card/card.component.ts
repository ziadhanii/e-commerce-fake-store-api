import { NotificationsService } from './../../../core/service/Notifications.service';
import { CurrencyPipe, NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { IProduct } from '../../../core/interface/Product/IProduct';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CartService } from '../../../core/service/cart.service';
import { EmptyComponent } from '../../empty/empty.component';

@Component({
  selector: 'app-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, RouterLink, ButtonModule, EmptyComponent],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input({ required: true }) isSmallCard: boolean = false;
  @Input({ required: true }) products!: IProduct[];
  @Input() searchTerm: string = '';
  isAddedToCart: boolean = false;
  private readonly cartService = inject(CartService);
  private readonly notificationsService = inject(NotificationsService);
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
