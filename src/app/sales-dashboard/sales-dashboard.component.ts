import { Component, OnInit } from '@angular/core';
import { SalesService } from '../services/sales.service';
import { ChartConfiguration } from 'chart.js';


@Component({
  selector: 'app-sales-dashboard',
  templateUrl: './sales-dashboard.component.html',
  styleUrls: ['./sales-dashboard.component.css']
})
export class SalesDashboardComponent implements OnInit {
  sales: any[] = [];
  filteredSales: any[] = [];
  totalSales: number = 0;
  searchTerm: string = '';

  // Chart Data
  barChartLabels: string[] = [];
  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      { data: [], label: 'Amount ₹' }
    ]
  };

  constructor(private salesService: SalesService) {}
  editIndex: number | null = null;
editSale: any = {};

editSaleRow(index: number) {
  this.editIndex = index;
  this.editSale = { ...this.filteredSales[index] }; // Clone the sale data
}

cancelEdit() {
  this.editIndex = null;
  this.editSale = {};
}

saveEdit(index: number) {
  // Update in full sales array
  const realIndex = this.sales.findIndex(s =>
    s.customer === this.filteredSales[index].customer &&
    s.product === this.filteredSales[index].product &&
    s.amount === this.filteredSales[index].amount &&
    s.date === this.filteredSales[index].date
  );

  if (realIndex > -1) {
    this.sales[realIndex] = { ...this.editSale };
    this.updateView();
    this.cancelEdit();
  }
}

deleteSale(index: number) {
  const realIndex = this.sales.findIndex(s =>
    s.customer === this.filteredSales[index].customer &&
    s.product === this.filteredSales[index].product &&
    s.amount === this.filteredSales[index].amount &&
    s.date === this.filteredSales[index].date
  );

  if (realIndex > -1) {
    this.sales.splice(realIndex, 1);
    this.updateView();
  }
}

  ngOnInit() {
    this.salesService.getSales().subscribe(data => {
      this.sales = data;
      this.updateView();
    });
    
  }

  updateView() {
    // Filter
    this.filteredSales = this.sales.filter(item =>
      item.customer.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      item.product.toLowerCase().includes(this.searchTerm.toLowerCase())
    );

    // Total
    this.totalSales = this.filteredSales.reduce((sum, item) => sum + item.amount, 0);

    // Chart
    this.barChartLabels = this.filteredSales.map(s => s.customer);
    this.barChartData = {
      labels: this.barChartLabels,
      datasets: [
        {
          data: this.filteredSales.map(s => s.amount),
          label: 'Amount ₹',
          backgroundColor: '#4caf50'
        }
      ]
    };
  }

  ngOnChanges() {
    this.updateView();
  }
}