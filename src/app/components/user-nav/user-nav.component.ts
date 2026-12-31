import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ripple } from 'primeng/ripple';
import { InputTextModule } from 'primeng/inputtext';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { Menubar } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { UserService } from '../../core/service/user.service';
import { CartService } from '../../core/service/cart.service';


@Component({
  selector: 'app-user-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Menubar, BadgeModule, AvatarModule, InputTextModule, Ripple, CommonModule, RouterLink, RouterLinkActive, OverlayBadgeModule],
  templateUrl: './user-nav.component.html',
  standalone: true,
  styleUrl: './user-nav.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class UserNavComponent {
  items: MenuItem[] | undefined;
  readonly logOut = signal(false);
  readonly cartCount = signal(0);

  private readonly userService = inject(UserService);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  readonly userName = this.userService.userName;

  ngOnInit() {
    this.getUserData();
    this.getUserCartCount();
    this.items = [
      {
        label: 'Home',
        icon: 'pi pi-home',
        path: 'home',
      },
      {
        label: 'Products',
        icon: 'pi pi-sparkles',
        path: 'products',
      },
      {
        label: 'Categories',
        icon: 'pi pi-th-large',
        path: 'categories',
      },
    ];
  }

  getUserData(): void {
    this.cartService.countOfCart.subscribe({
      next: (data) => {
        this.cartCount.set(data);
      }
    });
  }

  getUserCartCount(): void {
    const id = localStorage.getItem('token') ?? '';
    this.cartService.getUserCartCount(id).subscribe({
      next: (data) => {
        this.cartCount.set(data)
      }
    });
  }

  logOutUser(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    this.userService.userName.set('');
    this.logOut.set(true);
    this.router.navigate(['login']);
  }
}
