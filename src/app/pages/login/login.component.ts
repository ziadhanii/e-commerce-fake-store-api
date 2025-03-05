import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { Message } from 'primeng/message';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/service/auth.service';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';
import { ILogin } from '../../core/interface/Auth/ILogin';

@Component({
  selector: 'app-login',
  imports: [FormsModule, InputGroupModule, InputGroupAddonModule, InputTextModule, SelectModule, InputNumberModule, ReactiveFormsModule, ButtonModule, Message, CommonModule, Toast, ButtonModule],
  providers: [MessageService],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {



  email!: FormControl;
  password!: FormControl;
  loginForm!: FormGroup;

  constructor(private authService: AuthService, private messageService: MessageService, private router: Router) {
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
