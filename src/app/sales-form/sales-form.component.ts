import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalesService } from '../services/sales.service';

@Component({
  selector: 'app-sales-form',
  templateUrl: './sales-form.component.html',
  styleUrls:['./sales-form.component.css'],
})
export class SalesFormComponent {
  salesForm: FormGroup;

  constructor(private fb: FormBuilder, private salesService: SalesService) {
    this.salesForm = this.fb.group({
      customerName: ['', Validators.required],
      product: ['', Validators.required],
      amount: ['', Validators.required],
      date: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.salesForm.valid) {
      this.salesService.addSale(this.salesForm.value).subscribe(response => {
        console.log('Sale added:', response);
      });
    }
  }
}
