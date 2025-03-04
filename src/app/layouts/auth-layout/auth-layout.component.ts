import {Component} from '@angular/core';
import {AuthNavComponent} from '../../component/auth-nav/auth-nav.component';
import {AuthFooterComponent} from '../../component/auth-footer/auth-footer.component';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  imports: [AuthNavComponent, AuthFooterComponent, RouterOutlet],
  standalone: true,
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss'
})
export class AuthLayoutComponent {

}
