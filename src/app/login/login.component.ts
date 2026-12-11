import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { User } from '../model/user.model';
import { Router } from '@angular/router';

@Component({ selector: 'app-login', standalone: false, templateUrl: './login.component.html' })
export class LoginComponent {
  user = new User();
  err = 0;

  constructor(private authService: AuthService, private router: Router) {}

  onLoggedin() {
    this.authService.login(this.user).subscribe({
      next: data => {
        this.authService.saveToken(data.headers.get('Authorization')!);
        this.router.navigate(['/']);
      },
      error: () => this.err = 1
    });
  }
}
