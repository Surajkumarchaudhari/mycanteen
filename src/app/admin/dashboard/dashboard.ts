import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
// Remove AdminNavbarComponent import

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule], // Remove AdminNavbarComponent from here
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  totalFoods: number = 12;
  totalOrders: number = 25;
  pendingOrders: number = 5;
  todayOrders: number = 8;
  currentDate: Date = new Date();
  recentOrders: any[] = [];

  ngOnInit() {
    this.loadRecentOrders();
  }

  loadRecentOrders() {
    this.recentOrders = [
      {
        id: '101',
        item: 'Chicken Burger',
        customer: 'Rahul Sharma',
        amount: 180,
        status: 'pending'
      },
      {
        id: '102',
        item: 'Veg Pizza',
        customer: 'Priya Patel',
        amount: 250,
        status: 'preparing'
      },
      {
        id: '103',
        item: 'Cold Coffee',
        customer: 'Amit Kumar',
        amount: 80,
        status: 'completed'
      }
    ];
  }
}