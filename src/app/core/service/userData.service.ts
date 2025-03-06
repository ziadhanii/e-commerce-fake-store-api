import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { baseUrl } from '../apiRoot/baseUrl';

@Injectable({
  providedIn: 'root'
})
export class UserDataService {

  constructor(private http: HttpClient) { }
  userName: BehaviorSubject<string> = new BehaviorSubject<string>(localStorage.getItem('name') || '');
  getUserCartCount(id: string): Observable<any> {
    return this.http.get(`${baseUrl}/my-cart/${id}`);
  }

}
