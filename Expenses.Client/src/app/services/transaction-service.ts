import { Injectable } from '@angular/core';
import { Transaction } from '../models/transaction';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {

  private apiUrl = 'https://localhost:7244/api/Transactions/';

  constructor(private http: HttpClient) { }

  getAll() : Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.apiUrl);
  }

  getById(id: number) : Observable<Transaction> {
    return this.http.get<Transaction>(this.apiUrl+id);
  }

  create(transaction: Transaction) : Observable<Transaction> {
    return this.http.post<Transaction>(this.apiUrl, transaction);
  } 

  update(id: number, transaction: Transaction) : Observable<Transaction> {
    return this.http.put<Transaction>(this.apiUrl+id, transaction);
  }

  delete(id: number) : Observable<void> {
    return this.http.delete<void>(this.apiUrl+id);
  }
}
