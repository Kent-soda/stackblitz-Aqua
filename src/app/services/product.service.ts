import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  size: string;
  type: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'AquaPure Spring Water',
      description: 'Natural spring water from pristine mountain sources',
      price: 1.99,
      image: 'assets/images/spring-water.jpg',
      size: '500ml',
      type: 'Spring',
      inStock: true
    },
    {
      id: 2,
      name: 'AquaPure Mineral Water',
      description: 'Enhanced with essential minerals for better taste',
      price: 2.49,
      image: 'assets/images/mineral-water.jpg',
      size: '1L',
      type: 'Mineral',
      inStock: true
    },
    {
      id: 3,
      name: 'AquaPure Sparkling',
      description: 'Naturally carbonated water with crisp bubbles',
      price: 2.99,
      image: 'assets/images/sparkling-water.jpg',
      size: '750ml',
      type: 'Sparkling',
      inStock: true
    }
  ];

  private cart: CartItem[] = [];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  getCart(): CartItem[] {
    return this.cart;
  }

  addToCart(product: Product, quantity: number = 1) {
    const existingItem = this.cart.find(item => item.product.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({ product, quantity });
    }
  }

  removeFromCart(productId: number) {
    this.cart = this.cart.filter(item => item.product.id !== productId);
  }

  updateQuantity(productId: number, quantity: number) {
    const item = this.cart.find(item => item.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
      }
    }
  }

  getCartTotal(): number {
    return this.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  getCartItemCount(): number {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  clearCart() {
    this.cart = [];
  }
}