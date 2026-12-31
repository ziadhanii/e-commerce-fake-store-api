import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-user-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './user-footer.component.html',
  standalone: true,
  styleUrl: './user-footer.component.scss'
})
export class UserFooterComponent {

}
