import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private baseUrl = 'http://localhost:8080/api/auth';
  token$: BehaviorSubject<string> = new BehaviorSubject<string>('');
  token = this.token$.asObservable();
  invalidLogin = false;
  loginSuccess = false;
  invalidLogin$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  loginSuccess$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  constructor(private http: HttpClient,private router: Router) { }

  register(user: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/signin`, user);
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, credentials);
  }
  isUserLoggedIn() {
    return localStorage.getItem('token');
  }
  logOut(){
    localStorage.clear;
    sessionStorage.clear();
    this.invalidLogin=true;
     this.loginSuccess=false;
     this.loginSuccess$.next(false);
     this.invalidLogin$.next(true);
     this.token$.next('');
     this.router.navigate(['/login']);
  }
  setTokenValue(token:any){
     this.token$.next(token);
     this.invalidLogin=false;
     this.loginSuccess=true;
     this.loginSuccess$.next(true);
     this.invalidLogin$.next(false);
  }
  get getLoginSuccess$(): Observable<boolean> {
    return this.loginSuccess$.pipe(
      map((value: any) => !!value)
    )
  }

  get isLogged$(): Observable<boolean> {
    return this.token$.pipe(
      map((value: any) => !!value)
    )
  }
}