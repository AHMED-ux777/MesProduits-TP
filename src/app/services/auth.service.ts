import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { User } from '../model/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  apiURL = 'http://localhost:8081/users';
  token?: string | null;
  loggedUser?: string;
  roles?: string[];
  isloggedIn = false;
  private helper = new JwtHelperService();

  constructor(private router: Router, private http: HttpClient) {}

  login(user: User) {
    return this.http.post<User>(this.apiURL + '/login', user, { observe: 'response' });
  }
  saveToken(jwt: string) {
    localStorage.setItem('jwt', jwt);
    this.token = jwt;
    this.isloggedIn = true;
    this.decodeJWT();
  }
  decodeJWT() {
    if (!this.token) return;
    const decoded = this.helper.decodeToken(this.token);
    this.roles = decoded.roles;
    this.loggedUser = decoded.sub;
  }
  loadToken() {
    this.token = localStorage.getItem('jwt');
    this.isloggedIn = !!this.token && !this.isTokenExpired();
    this.decodeJWT();
  }
  getToken() { return this.token; }
  isTokenExpired(): boolean { return this.helper.isTokenExpired(this.token ?? null); }
  isAdmin(): boolean { return !!this.roles && this.roles.indexOf('ADMIN') >= 0; }
  logout() {
    this.loggedUser = undefined;
    this.roles = undefined;
    this.token = undefined;
    this.isloggedIn = false;
    localStorage.removeItem('jwt');
    this.router.navigate(['/login']);
  }
}
