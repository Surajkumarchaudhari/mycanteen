import { Component, OnDestroy, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-orders',
  standalone: true,
  imports: [CommonModule, FormsModule], // Remove AdminNavbarComponent from here
  templateUrl: './manage-orders.html',
  styleUrls: ['./manage-orders.css']
})
export class ManageOrdersComponent implements OnInit, OnDestroy {
  orders: any[] = [];
  filteredOrders: any[] = [];
  loading = false;
  statusFilter: string = 'all';
  api = "http://localhost/mycanteen-api/";
  intervalId: any;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadOrders();
    this.intervalId = setInterval(() => this.loadOrders(), 3000);
  }

  loadOrders() {
    this.loading = true;
    this.http.get(this.api + "getOrders.php").subscribe((res: any) => {
      this.orders = Array.isArray(res) ? res : (res.data || []);
      this.applyFilter();
      this.loading = false;
    });
  }

  applyFilter() {
    if (this.statusFilter === 'all') {
      this.filteredOrders = [...this.orders];
    } else {
      this.filteredOrders = this.orders.filter(o => o.status === this.statusFilter);
    }
  }

  getPendingCount(): number {
    return this.orders.filter(o => o.status === 'Pending').length;
  }

  getPreparingCount(): number {
    return this.orders.filter(o => o.status === 'Preparing').length;
  }

  getCompletedCount(): number {
    return this.orders.filter(o => o.status === 'Completed').length;
  }

  updateStatus(id: any, event: any) {
    const status = event.target.value;
    
    const data = new FormData();
    data.append("id", id);
    data.append("status", status);

    this.http.post(this.api + "updateOrderStatus.php", data)
      .subscribe(() => this.loadOrders());
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
}