import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from '../model/produit.model';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class ProduitService {
  apiURL = 'http://localhost:8080/api';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private headers() {
    return new HttpHeaders({ Authorization: 'Bearer ' + this.authService.getToken() });
  }
  listeProduit(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.apiURL + '/all', { headers: this.headers() });
  }
  ajouterProduit(prod: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.apiURL, prod, { headers: this.headers() });
  }
  supprimerProduit(id: number) {
    return this.http.delete(`${this.apiURL}/${id}`, { headers: this.headers() });
  }
  consulterProduit(id: number): Observable<Produit> {
    return this.http.get<Produit>(`${this.apiURL}/${id}`, { headers: this.headers() });
  }
  updateProduit(prod: Produit): Observable<Produit> {
    return this.http.put<Produit>(this.apiURL, prod, { headers: this.headers() });
  }
}
