import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { MenuComponent } from './menu.component';

describe('MenuComponent', () => {
  let component: MenuComponent;
  let fixture: ComponentFixture<MenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MenuComponent,
        HttpClientTestingModule,
        RouterTestingModule,
        FormsModule
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Additional useful tests
  it('should have initial state', () => {
    expect(component.loading).toBeTruthy();
    expect(component.allFoods).toEqual([]);
    expect(component.filteredFoods).toEqual([]);
    expect(component.searchTerm).toBe('');
    expect(component.selectedCategory).toBe('all');
    expect(component.sortBy).toBe('default');
    expect(component.currentPage).toBe(1);
  });

  it('should call loadMenu on init', () => {
    spyOn(component, 'loadMenu');
    component.ngOnInit();
    expect(component.loadMenu).toHaveBeenCalled();
  });

  it('should filter items by search term', () => {
    // Setup test data
    component.allFoods = [
      { name: 'Pizza', category: 'lunch' },
      { name: 'Burger', category: 'snacks' },
      { name: 'Pasta', category: 'lunch' }
    ];
    
    component.searchTerm = 'pizza';
    component.applyFilters();
    
    expect(component.filteredFoods.length).toBe(1);
    expect(component.filteredFoods[0].name).toBe('Pizza');
  });

  it('should filter items by category', () => {
    component.allFoods = [
      { name: 'Pizza', category: 'lunch' },
      { name: 'Burger', category: 'snacks' },
      { name: 'Pasta', category: 'lunch' }
    ];
    
    component.selectedCategory = 'lunch';
    component.applyFilters();
    
    expect(component.filteredFoods.length).toBe(2);
    expect(component.filteredFoods[0].category).toBe('lunch');
    expect(component.filteredFoods[1].category).toBe('lunch');
  });

  it('should sort items by price low to high', () => {
    component.allFoods = [
      { name: 'Pizza', price: 200 },
      { name: 'Burger', price: 100 },
      { name: 'Pasta', price: 150 }
    ];
    
    component.sortBy = 'price-low';
    const sorted = component.sortItems([...component.allFoods]);
    
    expect(sorted[0].price).toBe(100);
    expect(sorted[1].price).toBe(150);
    expect(sorted[2].price).toBe(200);
  });

  it('should sort items by price high to low', () => {
    component.allFoods = [
      { name: 'Pizza', price: 200 },
      { name: 'Burger', price: 100 },
      { name: 'Pasta', price: 150 }
    ];
    
    component.sortBy = 'price-high';
    const sorted = component.sortItems([...component.allFoods]);
    
    expect(sorted[0].price).toBe(200);
    expect(sorted[1].price).toBe(150);
    expect(sorted[2].price).toBe(100);
  });

  it('should increase quantity', () => {
    const item = { name: 'Pizza', quantity: 1 };
    const event = new Event('click');
    
    component.increaseQty(event, item);
    
    expect(item.quantity).toBe(2);
  });

  it('should decrease quantity', () => {
    const item = { name: 'Pizza', quantity: 2 };
    const event = new Event('click');
    
    component.decreaseQty(event, item);
    
    expect(item.quantity).toBe(1);
  });

  it('should not decrease quantity below 1', () => {
    const item = { name: 'Pizza', quantity: 1 };
    const event = new Event('click');
    
    component.decreaseQty(event, item);
    
    expect(item.quantity).toBe(1);
  });

  it('should show quantity controls', () => {
    const item = { name: 'Pizza', showQuantity: false };
    const event = new Event('click');
    
    component.showQuantity(event, item);
    
    expect(item.showQuantity).toBe(true);
  });

  it('should change page', () => {
    component.currentPage = 1;
    component.totalPages = 5;
    
    component.changePage(3);
    
    expect(component.currentPage).toBe(3);
  });

  it('should generate correct page numbers', () => {
    component.totalPages = 5;
    const pages = component.getPageNumbers();
    
    expect(pages.length).toBe(5);
    expect(pages).toEqual([1, 2, 3, 4, 5]);
  });

  it('should clear all filters', () => {
    component.searchTerm = 'pizza';
    component.selectedCategory = 'lunch';
    component.sortBy = 'price-low';
    
    component.clearFilters();
    
    expect(component.searchTerm).toBe('');
    expect(component.selectedCategory).toBe('all');
    expect(component.sortBy).toBe('default');
  });
});