import { Component, ViewEncapsulation } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../core/service/auth.service';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';
import { ILogin } from '../../core/interface/Auth/ILogin';
import { SharedModule } from '../../shared/modules/shared/shared.module';
import { UserDataService } from '../../core/service/userData.service';

@Component({
  selector: 'app-login',
  imports: [SharedModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class LoginComponent {

  email!: FormControl;
  password!: FormControl;
  loginForm!: FormGroup;

  constructor(private authService: AuthService, private messageService: MessageService, private router: Router, private userDataService: UserDataService) {
    this.initFormControls();
    this.initFormGroup();
  }

  initFormControls(): void {
    this.email = new FormControl('', [Validators.required, Validators.email]);
    this.password = new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(12)]);
  }
  initFormGroup(): void {
    this.loginForm = new FormGroup({
      email: this.email,
      password: this.password
    });
  }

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
            this.userDataService.userName.next(response.name);
            localStorage.setItem('name', response.name);
            localStorage.setItem('token', response._id);
            this.show('success', 'Success', 'Login Successful');
            this.router.navigate(['home']);
          }
        },
        error: (err) => {
          this.show('error', 'Error', err.error.error);
        }
      }
    );
  }


  show(severity: string, summary: string, detail: string) {
    this.messageService.add({
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3000
    });
  }
}
