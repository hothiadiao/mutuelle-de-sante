/*import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PrestationService {

  constructor() { }
    // Méthode pour obtenir le nombre d'adhérents (données simulées)
     getPrestationCount(): Observable<{ count: number }> {
      const simulatedPrestationCount = 900;  // Données simulées pour les étudiants
      return of({ count: simulatedPrestationCount });
     }
  
}*/
import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PrestationService {

  prestations = [
    { id: 1, type: 'Consultation' },
    { id: 2, type: 'Médicament' }
  ];

  getPrestationCount() {
    return of({ count: this.prestations.length });
  }
}

