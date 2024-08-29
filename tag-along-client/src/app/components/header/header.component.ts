import { Component, OnInit } from '@angular/core';
import { tap } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/services/authentication.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  isUserLoggedIn = false;

  constructor(private authenticationService:AuthenticationService) { }

  ngOnInit(){
    this.authenticationService.getLoginSuccess$.pipe(tap(value => this.isUserLoggedIn=value));
  }

}
