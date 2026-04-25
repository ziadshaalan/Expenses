import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../services/transaction-service';
import { Transaction } from '../../models/transaction';
import { Router } from '@angular/router';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transaction-list.html',
  styleUrls: ['./transaction-list.css'],
})
export class TransactionList implements OnInit {

  // ✅ Use signals for reactive data
  transactions = signal<Transaction[]>([]);

  // Computed signals for totals
  totalIncome = computed(() => 
    this.transactions().filter(t => t.type.toLowerCase() === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  totalExpenses = computed(() =>
    this.transactions().filter(t => t.type.toLowerCase() === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  netBalance = computed(() => this.totalIncome() - this.totalExpenses());

  constructor(private transactionService: TransactionService,
    private router : Router
  ) {}

  ngOnInit(): void {
    console.log('TransactionList init');
    this.loadTransactions();
  }

  loadTransactions(): void {
    this.transactionService.getAll().subscribe({
      next: (data) => {
        console.log('API returned:', data);
        this.transactions.set(data); // ✅ update signal
      },
      error: (err) => console.error('API error:', err)
    });
  }

  editTransaction(transaction : Transaction){
    if(transaction.id){
      this.router.navigate(['/edit', transaction.id])
    }

  }

 
  showConfirm = false;

  openConfirm(){
    console.log("clicked");
    this.showConfirm = true;

  }

   deleteTransaction(transaction: Transaction){
    if(transaction.id){
      if(confirm("Are you sure you want to delete this transaction"))
      this.transactionService.delete(transaction.id).subscribe({
          next: () => {
            this.router.navigate(['/transactions']);
            this.loadTransactions();
          },
          error: (error) => {
            console.log('Error - ', error);
          }
        })
    }
  }
  

}