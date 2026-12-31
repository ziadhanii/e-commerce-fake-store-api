import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { baseUrl, baseUrlProducts } from '../apiRoot/baseUrl';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly http = inject(HttpClient);


  getAllProducts(): Observable<any> {
    return this.http.get(baseUrlProducts);
  }

}
