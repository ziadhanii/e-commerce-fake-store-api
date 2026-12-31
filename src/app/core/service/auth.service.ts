import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { IRegister } from '../interface/Auth/IRegister';
import { ILogin } from '../interface/Auth/ILogin';
import { baseUrl } from '../apiRoot/baseUrl';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);

  register(registerData: IRegister): Observable<any> {
    return this.http.post(`${baseUrl}/api/users`, registerData);
  }

  login(loginData: ILogin): Observable<any> {
    return this.http.post(`${baseUrl}/api/users/auth`, loginData);
  }
  authorized(): boolean {
    // Returns true if a token exists in the local storage
    return !!localStorage.getItem('token');
  }

}
