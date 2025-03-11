import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { baseUrl, baseUrlProducts } from '../apiRoot/baseUrl';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }


  getAllProducts(): Observable<any> {
    return this.http.get(baseUrlProducts);
  }

}
