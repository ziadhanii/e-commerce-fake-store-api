import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/service/auth.service';
import { MessageService } from 'primeng/api';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { Message } from 'primeng/message';
import { Router } from '@angular/router';
import { ILogin } from '../../core/interface/Auth/ILogin';
import { UserService } from '../../core/service/user.service';
import { NotificationsService } from '../../core/service/Notifications.service';

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    InputGroupModule,
    InputGroupAddonModule,
    InputTextModule,
    ButtonModule,
    Message,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class LoginComponent {

  readonly email = new FormControl('', [Validators.required, Validators.email]);
  readonly password = new FormControl('', [
    Validators.required,
    Validators.minLength(6),
    Validators.maxLength(12),
  ]);
  readonly loginForm = new FormGroup({
    email: this.email,
    password: this.password,
  });

  private readonly authService = inject(AuthService);
  private readonly notificationsService = inject(NotificationsService);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);

  onSubmit() {
    if (this.loginForm.valid) {
      this.signIn(this.loginForm.value);
    } else {
      this.loginForm.markAllAsTouched()
      Object.keys(this.loginForm.controls).
        forEach(control => {
          this.loginForm.controls[control].markAsDirty();
        });
    }
  }

  signIn(data: ILogin): void {
    this.authService.login(data).subscribe(
      {
        next: (response) => {
          if (response._id) {
            this.userService.userName.set(response.name);
            localStorage.setItem('name', response.name);
            localStorage.setItem('token', response._id);
            this.notificationsService.showSuccess('Success', 'Login Successful');
            this.router.navigate(['home']);
          }
        },
        error: (err) => {
          this.notificationsService.showError('Error', err.error.error);
        }
      }
    );
  }

}
