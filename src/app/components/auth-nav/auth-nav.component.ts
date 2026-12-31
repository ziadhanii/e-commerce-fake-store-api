import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ripple } from 'primeng/ripple';
import { InputTextModule } from 'primeng/inputtext';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { Menubar } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-auth-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Menubar, RouterLink, RouterLinkActive],
  templateUrl: './auth-nav.component.html',
  standalone: true,
  styleUrl: './auth-nav.component.scss'
})
export class AuthNavComponent {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'login',
        icon: 'pi pi-sign-in',
        path: 'login',
      },
      {
        label: 'register',
        icon: 'pi pi-user-plus',
        path: 'register',
      },
    ];
  }
}
