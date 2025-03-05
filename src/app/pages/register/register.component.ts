import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, FormsModule, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { Message } from 'primeng/message';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/service/auth.service';
import { IRegister } from '../../core/interface/IRegister';
import { Toast, ToastModule } from 'primeng/toast';
import { Ripple } from 'primeng/ripple';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';



@Component({
  selector: 'app-register',
  imports: [FormsModule, InputGroupModule, InputGroupAddonModule, InputTextModule, SelectModule, InputNumberModule, ReactiveFormsModule, ButtonModule, Message, CommonModule, Toast, ButtonModule],
  providers: [MessageService],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {


  name!: FormControl;
  email!: FormControl;
  password!: FormControl;
  rePassword!: FormControl
  registrationForm!: FormGroup;

  constructor(private authService: AuthService, private messageService: MessageService, private router: Router) {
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
            this.show('success', 'Success', 'Registration successful');
            this.router.navigate(['login']);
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
