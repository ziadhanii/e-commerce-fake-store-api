import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { baseUrl } from '../apiRoot/baseUrl';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  countOfCart: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  private readonly http = inject(HttpClient);
  getUserCartCount(id: string): Observable<any> {
    return this.http.get(`${baseUrl}/my-cart/${id}`);
  }

  addToCart(userData: { userId: string, productId: string }): Observable<any> {
    return this.http.post(`${baseUrl}/add-to-cart`, userData);
  }
}
