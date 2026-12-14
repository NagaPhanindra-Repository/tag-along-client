import { Component, HostListener, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AuthenticationService } from 'src/app/services/authentication.service';
import { JwtServiceService } from 'src/app/services/jwt-service.service';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class HeaderComponent implements OnInit {

  isUserLoggedIn = this.authenticationService.loginSuccess$.asObservable;
  sampleData: string = '';
  isNavbarFixed: boolean = false;

  @HostListener('window:scroll') onScroll() {
    if (window.scrollY > 100) {
      this.isNavbarFixed = true;
    } else {
      this.isNavbarFixed = false;
    }
  }

  constructor(public authenticationService: AuthenticationService, public jwstService: JwtServiceService) { }

  ngOnInit() {

    console.log('is user logged in');
    console.log(this.isUserLoggedIn);

    //this.authenticationService.getLoginSuccess$.pipe(tap(value => this.isUserLoggedIn=value));
    console.log(this.isUserLoggedIn);
  }
  logOut() {
    this.authenticationService.logOut();
  }

}
