import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-auth-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './auth-footer.component.html',
  standalone: true,
  styleUrl: './auth-footer.component.scss'
})
export class AuthFooterComponent {

}
