import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import Product from '../models/Product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  apiUrl : string = 'http://127.0.0.1:8000/api';
  http = inject(HttpClient);

  getProduits() : Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products`)
  }
}
