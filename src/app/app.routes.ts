import { Routes } from '@angular/router';

// Public Pages
import { HomeComponent } from './pages/home/home';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { MenuComponent } from './pages/menu/menu';
import { CartComponent } from './pages/cart/cart';
import { OrdersComponent } from './pages/orders/orders';

// Admin Components
import { DashboardComponent } from './admin/dashboard/dashboard';
import { AddFoodComponent } from './admin/add-food/add-food';
import { ManageFoodComponent } from './admin/manage-food/manage-food';
import { ManageOrdersComponent } from './admin/manage-orders/manage-orders';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'cart', component: CartComponent },
  { path: 'orders', component: OrdersComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
    path: 'admin',
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'add-food', component: AddFoodComponent },
      { path: 'manage-food', component: ManageFoodComponent },
      { path: 'manage-orders', component: ManageOrdersComponent }
    ]
  },

  { path: '**', redirectTo: '/home' }
];