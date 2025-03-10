import { NotificationsService } from './../../core/service/Notifications.service';
import { Component, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { AuthService } from '../../core/service/auth.service';
import { IRegister } from '../../core/interface/Auth/IRegister';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';
import { SharedModule } from '../../shared/modules/shared/shared.module';
import { UserService } from '../../core/service/user.service';



@Component({
  selector: 'app-register',
  imports: [SharedModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class RegisterComponent {
  isRegistered: boolean = false;

  name!: FormControl;
  email!: FormControl;
  password!: FormControl;
  rePassword!: FormControl
  registrationForm!: FormGroup;

  constructor(
    private authService: AuthService,
    private notificationsService: NotificationsService,
    private router: Router,
    private userService: UserService
  ) {
    this.initFormControls();
    this.initFormGroup();
  }

  initFormControls(): void {
    this.name = new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]);
    this.email = new FormControl('', [Validators.required, Validators.email]);
    this.password = new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(12)]);
    this.rePassword = new FormControl('', [Validators.required, this.passwordMatchValidator(this.password)]);
  }
  initFormGroup(): void {
    this.registrationForm = new FormGroup({
      name: this.name,
      email: this.email,
      password: this.password,
      rePassword: this.rePassword
    });
  }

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
      this.signUp(this.registrationForm.value);
      this.isRegistered = true;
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
                this.userService.userName.next(response.name);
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
