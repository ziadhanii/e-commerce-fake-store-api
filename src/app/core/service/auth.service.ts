import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { baseUrl } from '../apiRoot/baseUrl';
import { IRegister } from '../interface/Auth/IRegister';
import { ILogin } from '../interface/Auth/ILogin';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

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
