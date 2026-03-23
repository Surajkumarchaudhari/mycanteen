import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './orders.html',
  styleUrls: ['./orders.css']
})
export class OrdersComponent implements OnInit, OnDestroy {
  orders: any[] = []; // This was missing
  api: string = 'http://localhost/mycanteen-api/';
  intervalId: any;
  isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    this.loadOrders();
    
    if (this.isBrowser) {
      this.intervalId = setInterval(() => {
        this.loadOrders();
      }, 3000);
    }
  }

  loadOrders() {
    if (!this.isBrowser) return;

    const userStr = localStorage.getItem('user');
    if (!userStr) {
      this.orders = [];
      return;
    }

    try {
      const user = JSON.parse(userStr);
      
      if (!user.email) return;

      this.http.get(this.api + 'getUserOrders.php?user_name=' + encodeURIComponent(user.email))
        .subscribe({
          next: (res: any) => {
            if (Array.isArray(res)) {
              this.orders = res;
            } else if (res.data && Array.isArray(res.data)) {
              this.orders = res.data;
            } else {
              this.orders = [];
            }
            
            this.orders.forEach(order => {
              if (!order.status) {
                order.status = 'Pending';
              }
            });
          },
          error: (err) => {
            console.error('Error loading orders:', err);
            this.orders = [];
          }
        });
    } catch (error) {
      console.error('Error parsing user:', error);
      this.orders = [];
    }
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}