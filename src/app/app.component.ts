import { Component } from '@angular/core';

interface MenuItem {
  title: string;
  url: string;
  icon: string;
  isActive?: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  public appPages: MenuItem[] = [
    { title: 'Home', url: '/home', icon: 'home', isActive: true },
    { title: 'Products', url: '/products', icon: 'water' },
    { title: 'Cart', url: '/cart', icon: 'cart' },
    { title: 'Profile', url: '/profile', icon: 'person' }
  ];

  public infoPages: MenuItem[] = [
    { title: 'About the App', url: '/about', icon: 'information-circle' },
    { title: 'Developers', url: '/developers', icon: 'people' }
  ];

  constructor() {}

  setActive(page: MenuItem) {
    this.appPages.forEach(p => p.isActive = false);
    this.infoPages.forEach(p => p.isActive = false);
    page.isActive = true;
  }
}