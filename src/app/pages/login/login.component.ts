import { Component, ViewEncapsulation, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../core/service/auth.service';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';
import { ILogin } from '../../core/interface/Auth/ILogin';
import { SharedModule } from '../../shared/modules/shared/shared.module';
import { UserService } from '../../core/service/user.service';
import { NotificationsService } from '../../core/service/Notifications.service';

@Component({
  selector: 'app-login',
  imports: [SharedModule],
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
            this.userService.userName.next(response.name);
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
