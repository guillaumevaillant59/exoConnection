import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../services/product-service';
import Product from '../../models/Product.model';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent implements OnInit{
  pr=inject(ProductService);
  produits=signal<Product[]>([]);

  ngOnInit(): void {
    this.pr.getProduits().subscribe({
      next : (res) => {
        this.produits.set(res)
      }
    })
  }

  
}
