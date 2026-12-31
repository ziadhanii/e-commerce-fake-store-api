import { Component, ViewEncapsulation, inject } from '@angular/core';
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
  imports: [Menubar, BadgeModule, AvatarModule, InputTextModule, Ripple, CommonModule, RouterLink, RouterLinkActive, OverlayBadgeModule],
  templateUrl: './user-nav.component.html',
  standalone: true,
  styleUrl: './user-nav.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class UserNavComponent {
  items: MenuItem[] | undefined;
  logOut: boolean = false;
  userName: string = '';
  cartCount: number = 0;
  private readonly userService = inject(UserService);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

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
    this.userService.userName.subscribe({
      next: (data) => {
        this.userName = data;
      },
    });
    this.cartService.countOfCart.subscribe({
      next: (data) => {
        this.cartCount = data;
      }
    });
  }

  getUserCartCount(): void {
    const id = localStorage.getItem('token') ?? '';
    this.cartService.getUserCartCount(id).subscribe({
      next: (data) => {
        this.cartCount = data
      }
    });
  }

  logOutUser(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    this.userService.userName.next('');
    this.logOut = true;
    this.router.navigate(['login']);
  }
}
