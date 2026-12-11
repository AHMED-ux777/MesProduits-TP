import { Component, OnInit } from '@angular/core';
import { Produit } from '../model/produit.model';
import { ProduitService } from '../services/produit.service';
import { AuthService } from '../services/auth.service';

@Component({ selector: 'app-produits', standalone: false, templateUrl: './produits.component.html' })
export class ProduitsComponent implements OnInit {
  produits: Produit[] = [];

  constructor(private produitService: ProduitService, public authService: AuthService) {}

  ngOnInit() {
    this.produitService.listeProduit().subscribe(prods => this.produits = prods);
  }
  supprimerProduit(p: Produit) {
    if (confirm('Etes-vous sûr ?'))
      this.produitService.supprimerProduit(p.idProduit)
        .subscribe(() => this.SuprimerProduitDuTableau(p));
  }
  SuprimerProduitDuTableau(prod: Produit) {
    this.produits = this.produits.filter(p => p.idProduit !== prod.idProduit);
  }
}
