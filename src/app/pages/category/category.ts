import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../services/category-service';
import Category from '../../models/Category.model';

@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class CategoryComponent implements OnInit{
  cr=inject(CategoryService);
  categories = signal<Category[]>([]);
  

  ngOnInit(): void {
    this.cr.getCategories().subscribe( {
      next : (res) =>
        this.categories.set(res)
      })
  }
}
