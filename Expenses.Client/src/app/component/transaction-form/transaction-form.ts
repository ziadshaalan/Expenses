import { Component, OnInit } from '@angular/core';
import { TransactionService } from '../../services/transaction-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { subscribeOn } from 'rxjs';

@Component({
  selector: 'app-transaction-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.css',
})
export class TransactionForm implements OnInit {

  incomeCategories = [
    'Salary',
    'Freelance',
    'Investment'
  ];

  expenseCategories = [
    'Food',
    'Transportations',
    'Entertainment'
  ];

  avaliableCategories: string[] = [];

  editMode = false;
  transactionId?: number;

  transactionForm: FormGroup;

  constructor(private fb: FormBuilder,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private transactionService: TransactionService) {
    this.transactionForm = this.fb.group({
      type: ['Expense', Validators.required],
      category: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(0)]],
      createdAt: [new Date().toISOString().split('T')[0], Validators.required]
    })
  }

  ngOnInit(): void {
    const type = this.transactionForm.get('type')?.value;
    this.updateAvaliableCategories(type);

    const id = this.activatedRoute.snapshot.paramMap.get("id");
    if (id) {
      this.editMode = true;
      this.transactionId = +id; //Convert number to string

      this.loadTransaction(this.transactionId)
    }


  }



  onTypeChange() {
    const type = this.transactionForm.get('type')?.value;
    this.updateAvaliableCategories(type);

  }

  updateAvaliableCategories(type: string) {
    this.avaliableCategories = type === 'Expense' ? this.expenseCategories : this.incomeCategories;
    this.transactionForm.patchValue({ category: '' });
  }

  loadTransaction(id: number) {
    this.transactionService.getById(id).subscribe({
      next: (transaction) => {

        this.updateAvaliableCategories(transaction.type);


        this.transactionForm.patchValue({
          type: transaction.type,
          category: transaction.category,
          amount: transaction.amount,
          createdAt: new Date(transaction.createdAt).toISOString().split('T')[0]
        })

      },

      error: (error) => {
        console.log('Error - ', error);
      }
    })
  }


  onSubmit() {
    if (this.transactionForm.valid) {
      const transaction = this.transactionForm.value;

      if (this.editMode && this.transactionId) {
        this.transactionService.update(this.transactionId, transaction).subscribe({
          next: () => {
            this.router.navigate(['/transactions']);
          },
          error: (error) => {
            console.log('Error - ', error);
          }
        })
      } else {
        this.transactionService.create(transaction).subscribe({
          next: () => {
            this.router.navigate(['/transactions']);
          },
          error: (error) => {
            console.log('Error - ', error);
          }
        })
      }

    }

  }

  cancel() {
    this.router.navigate(['/transactions'])
  }


}
