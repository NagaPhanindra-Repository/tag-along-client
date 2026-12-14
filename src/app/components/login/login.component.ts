import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AuthenticationService } from '../../services/authentication.service';
import { Router, ActivatedRoute } from '@angular/router';
import { User } from 'src/app/model/user';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class LoginComponent {

  credentials: any = { usernameOrEmail: '', password: '' };
  errorMessage = 'Invalid Credentials';
  successMessage!: string;
  invalidLogin = false;
  loginSuccess = false;
  user: User = new User();

  constructor(private authService: AuthenticationService, private route: ActivatedRoute,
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
  register() {
    this.authService.register(this.user).subscribe(() => {
      console.log('Success');

    }, error => {
      console.error('Registration error: ', error);
    });
    this.change_to_login();
  }


  // new code
  time_to_show_login: number = 400;
  time_to_hidden_login: number = 200;

  change_to_login(): void {
    this.hidden_login_sign_up_button();
    const contForms = document.querySelector('.cont_forms') as HTMLElement;
    const contFormLogin = document.querySelector('.cont_form_login') as HTMLElement;
    const contFormSignUp = document.querySelector('.cont_form_sign_up') as HTMLElement;

    contForms.className = "cont_forms cont_forms_active_login";
    contFormLogin.style.display = "block";
    contFormSignUp.style.opacity = "0";

    setTimeout(() => {
      contFormLogin.style.opacity = "1";
    }, this.time_to_show_login);

    setTimeout(() => {
      contFormSignUp.style.display = "none";
    }, this.time_to_hidden_login);
  }

  time_to_show_sign_up: number = 100;
  time_to_hidden_sign_up: number = 400;

  change_to_sign_up(at?: any): void {
    this.hidden_login_sign_up_button();
    const contForms = document.querySelector('.cont_forms') as HTMLElement;
    const contFormSignUp = document.querySelector('.cont_form_sign_up') as HTMLElement;
    const contFormLogin = document.querySelector('.cont_form_login') as HTMLElement;

    contForms.className = "cont_forms cont_forms_active_sign_up";
    contFormSignUp.style.display = "block";
    contFormLogin.style.opacity = "0";

    setTimeout(() => {
      contFormSignUp.style.opacity = "1";
    }, this.time_to_show_sign_up);

    setTimeout(() => {
      contFormLogin.style.display = "none";
    }, this.time_to_hidden_sign_up);
  }

  time_to_hidden_all: number = 500;
  time_to_hide_login_btn: number = 500;

  hidden_login_and_sign_up(): void {
    const contForms = document.querySelector('.cont_forms') as HTMLElement;
    const contFormSignUp = document.querySelector('.cont_form_sign_up') as HTMLElement;
    const contFormLogin = document.querySelector('.cont_form_login') as HTMLElement;

    contForms.className = "cont_forms";
    contFormSignUp.style.opacity = "0";
    contFormLogin.style.opacity = "0";

    setTimeout(() => {
      contFormSignUp.style.display = "none";
      contFormLogin.style.display = "none";
    }, this.time_to_hidden_all);

  }

  hidden_login_sign_up_button(): void {
    const contFormLoginBtn = document.querySelector('.col_md_login') as HTMLElement;
    const contFormSignUpBtn = document.querySelector('.col_md_sign_up') as HTMLElement;
    contFormLoginBtn.style.opacity = "0";
    contFormSignUpBtn.style.opacity = "0";

    setTimeout(() => {

      contFormLoginBtn.style.display = "none";
      contFormSignUpBtn.style.display = "none";
    }, this.time_to_hide_login_btn);
  }


}
