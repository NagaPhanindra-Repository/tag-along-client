import { Injectable } from '@angular/core';
import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Observable, of } from 'rxjs';

import {
  catchError,
  first,
  mergeMap,
  mergeMapTo,
  withLatestFrom
} from 'rxjs/operators';
import { iif } from 'rxjs';
import { Router } from '@angular/router';
import { AuthenticationService } from './authentication.service';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationInterceptorService implements  HttpInterceptor {
  constructor(private authService: AuthenticationService, private router: Router) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
  req = req.clone({
    setHeaders: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    },
  });

  return next.handle(req);
}
}
