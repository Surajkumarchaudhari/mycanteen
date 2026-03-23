import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {
  cart: any[] = [];
  total: number = 0;
  api: string = 'http://localhost/mycanteen-api/';
  isBrowser: boolean;

  constructor(
    private cartService: CartService,
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cart = this.cartService.getCart();
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.cart.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );
  }

  remove(index: number) {
    if (this.isBrowser && confirm('Remove this item from cart?')) {
      this.cartService.removeItem(index);
      this.loadCart();
    }
  }

  // ADD THIS MISSING METHOD
  onImgError(event: any) {
    event.target.src = 'assets/images/fallback.jpg';
    event.target.onerror = null;
  }

  placeOrder() {
    if (!this.isBrowser) return;

    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    
    if (!user) {
      alert('⚠️ Please login first');
      this.router.navigate(['/login']);
      return;
    }

    if (this.cart.length === 0) {
      alert('Your cart is empty');
      return;
    }

    let ordersPlaced = 0;
    
    this.cart.forEach((item) => {
      const formData = new FormData();
      formData.append('user_name', user.email || user.name || 'User');
      formData.append('food_name', item.name);
      formData.append('quantity', item.quantity.toString());
      formData.append('total_price', (item.price * item.quantity).toString());

      this.http.post(this.api + 'placeOrder.php', formData).subscribe({
        next: () => {
          ordersPlaced++;
          if (ordersPlaced === this.cart.length) {
            alert('🎉 Order placed successfully!');
            this.cartService.clearCart();
            this.loadCart();
          }
        },
        error: (err) => {
          console.error('Order error:', err);
          alert('Error placing order. Please try again.');
        }
      });
    });
  }
}