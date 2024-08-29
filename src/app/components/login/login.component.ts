import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from '../../services/authentication.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  credentials: any = { usernameOrEmail: '', password: '' };
  errorMessage = 'Invalid Credentials';
  successMessage!: string;
  invalidLogin = false;
  loginSuccess = false;

  constructor(private authService: AuthenticationService,  private route: ActivatedRoute,
    private router: Router) { }

  login() {
    this.authService.login(this.credentials).subscribe((response) => {
      console.log(response.accessToken)
      localStorage.setItem('token', response.accessToken);
      this.authService.setTokenValue(response.accessToken);
      this.invalidLogin = false;
      this.loginSuccess = true;
      this.successMessage = 'Login Successful.';
      this.router.navigate(['/home']);
    }, error => {
      this.invalidLogin = true;
      this.loginSuccess = false;
      console.error('Login error: ', error);
    });
  }

  

}
