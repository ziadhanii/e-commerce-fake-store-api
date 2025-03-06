import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { baseUrl } from '../apiRoot/baseUrl';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(private http: HttpClient) { }
  getUserCartCount(id: string): Observable<any> {
    return this.http.get(`${baseUrl}/my-cart/${id}`);
  }
}
