import {Component} from '@angular/core';
import {UserNavComponent} from '../../component/user-nav/user-nav.component';
import {UserFooterComponent} from '../../component/user-footer/user-footer.component';
import {HomeComponent} from '../../pages/home/home.component';

@Component({
  selector: 'app-user-layout',
  imports: [UserNavComponent, UserFooterComponent, HomeComponent],
  standalone: true,
  templateUrl: './user-layout.component.html',
  styleUrl: './user-layout.component.scss'
})
export class UserLayoutComponent {

}
