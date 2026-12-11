import { Component, OnInit } from '@angular/core';
import { Produit } from '../model/produit.model';
import { ProduitService } from '../services/produit.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({ selector: 'app-update-produit', standalone: false, templateUrl: './update-produit.component.html' })
export class UpdateProduitComponent implements OnInit {
  currentProduit = new Produit();

  constructor(private activatedRoute: ActivatedRoute, private router: Router,
              private produitService: ProduitService) {}

  ngOnInit() {
    this.produitService.consulterProduit(this.activatedRoute.snapshot.params['id'])
      .subscribe(prod => this.currentProduit = prod);
  }
  updateProduit() {
    this.produitService.updateProduit(this.currentProduit).subscribe({
      next: () => this.router.navigate(['produits']),
      error: () => alert('Problème lors de la modification !')
    });
  }
}
