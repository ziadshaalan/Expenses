import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, pipe, tap } from 'rxjs';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { Token } from '@angular/compiler';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = 'https://localhost:7244/api/Auth';

  // BehaviorSubject holds the current login state — emits to any component subscribed to it eg.(update UI templates of the user logged in)
// starts as null (not logged in), switches to 'user' when logged in
  private currentUserSubject = new BehaviorSubject<string | null>(null)
// exposed as read-only Observable so outside components can listen but not change the state directly
  currentUser$ = this.currentUserSubject.asObservable();


  constructor(
    private http: HttpClient,
    private router: Router,

    // on app start, check if token already exists in localStorage
  // if yes, user was previously logged in → restore their logged-in state without forcing them to login again
  ) { 
    const token = localStorage.getItem('token');
    if(token){
      this.currentUserSubject.next('user');
    }

  }

  login(credentials: User): Observable<AuthResponse> {  //whatever comes back from the backend, expect it to have these fields(Token, Email)
    return this.http.post<AuthResponse>(this.apiUrl + '/Login', credentials)
    .pipe(
      tap((response) => {
        localStorage.setItem('token', response.token);
         this.currentUserSubject.next('user');

      }),
    );
  }

  register(credentials: User): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.apiUrl + '/Register', credentials)
    .pipe(            // chain operators to handle the response before it reaches the subscriber
      tap((response) => {   // side effects — save token + update login state WITHOUT changing the response data
        localStorage.setItem('token', response.token);  // persist token so user stays logged in on refresh
         this.currentUserSubject.next('user');  // tell the rest of the app the user is now logged in
      }),

      //When response arrives: Take the token and Store it in localStorage
    );
  }

  logout(): void {
    localStorage.removeItem('token');
      this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }


  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {

    return localStorage.getItem('token');

  }

}
