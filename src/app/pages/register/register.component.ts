import { NotificationsService } from './../../core/service/Notifications.service';
import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { AuthService } from '../../core/service/auth.service';
import { IRegister } from '../../core/interface/Auth/IRegister';
import { MessageService } from 'primeng/api';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { Message } from 'primeng/message';
import { Router } from '@angular/router';
import { UserService } from '../../core/service/user.service';



@Component({
  selector: 'app-register',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    InputGroupModule,
    InputGroupAddonModule,
    InputTextModule,
    ButtonModule,
    Message,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class RegisterComponent {
  readonly isRegistered = signal(false);

  readonly name = new FormControl('', [
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(20),
  ]);
  readonly email = new FormControl('', [Validators.required, Validators.email]);
  readonly password = new FormControl('', [
    Validators.required,
    Validators.minLength(6),
    Validators.maxLength(12),
  ]);
  readonly rePassword = new FormControl('', [
    Validators.required,
    this.passwordMatchValidator(this.password),
  ]);
  readonly registrationForm = new FormGroup({
    name: this.name,
    email: this.email,
    password: this.password,
    rePassword: this.rePassword,
  });

  private readonly authService = inject(AuthService);
  private readonly notificationsService = inject(NotificationsService);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);

  passwordMatchValidator(pass: AbstractControl): ValidatorFn {
    return (repass: AbstractControl): { [key: string]: boolean } | null => {
      if (pass.value !== repass.value || repass.value === '') {
        return { passNotMatch: true };
      } else
        return null;
    };
  }

  onSubmit() {
    if (this.registrationForm.valid) {
      this.signUp(this.registrationForm.getRawValue() as IRegister);
      this.isRegistered.set(true);
    } else {
      this.registrationForm.markAllAsTouched()
      Object.keys(this.registrationForm.controls).
        forEach(control => {
          this.registrationForm.controls[control].markAsDirty();
        });
    }
  }

  signUp(data: IRegister): void {
    this.authService.register(data).subscribe(
      {
        next: (response) => {
          if (response._id) {
            this.notificationsService.showSuccess('Success', 'Registration successful');
            const { email, password } = data;
            this.authService.login({ email, password }).subscribe({
              next: (response) => {
                localStorage.setItem('token', response._id);
                localStorage.setItem('name', response.name);
                this.router.navigate(['home']);
                this.userService.userName.set(response.name);
              },
              error: () => {
                this.router.navigate(['login']);
              },
            });
          }
        },
        error: (err) => {
          this.notificationsService.showError('Error', err.error.error);
        }
      }
    );
  }
}
