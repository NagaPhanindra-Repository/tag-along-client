import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { AuthenticationService } from './authentication.service';

@Injectable({
  providedIn: 'root'
})
export class JwtServiceService {

  constructor() { 
    
  }

  token = localStorage.getItem('token') ;

  getUserSubject(){
    return jwtDecode(this.token as any);
  }
}
