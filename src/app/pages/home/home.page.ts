import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  featuredProducts: any[] = [];

  constructor(public productService: ProductService) {}

  ngOnInit() {
    this.featuredProducts = this.productService.getProducts().slice(0, 3);
  }
}