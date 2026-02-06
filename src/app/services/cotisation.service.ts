import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CotisationService {

  // Liste de cotisations simulée
  cotisations = [
    { id: 1, montant: 7000 },
    { id: 2, montant: 7000 },
    { id: 3, montant: 3500 }
  ];

  constructor() {}

  // Retourne la somme totale des cotisations
  getSommeCotisee(): Observable<number> {
    const total = this.cotisations.reduce((acc, c) => acc + c.montant, 0);
    return of(total); // Observable pour simuler un appel HTTP
  }

  // Optionnel : retourner toutes les cotisations
  getCotisations(): Observable<any[]> {
    return of(this.cotisations);
  }
}
