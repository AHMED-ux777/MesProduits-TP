import { Component, OnInit } from '@angular/core';
import { Produit } from '../model/produit.model';
import { ProduitService } from '../services/produit.service';
import { Router } from '@angular/router';

@Component({ selector: 'app-add-produit', standalone: false, templateUrl: './add-produit.component.html' })
export class AddProduitComponent {
  newProduit = new Produit();

  constructor(private produitService: ProduitService, private router: Router) {}

  addProduit() {
    this.produitService.ajouterProduit(this.newProduit)
      .subscribe(() => this.router.navigate(['produits']));
  }
}
