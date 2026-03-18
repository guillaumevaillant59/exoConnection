import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import Category from '../models/Category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  apiUrl : string = 'http://127.0.0.1:8000/api';
  http = inject(HttpClient);

  getCategories() : Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/category`)
  }
}
