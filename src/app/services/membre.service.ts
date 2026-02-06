/*import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MembreService {

  constructor() {}
     // Méthode pour obtenir le nombre de membres (données simulées)
   getMembreCount(): Observable<{ count: number }> {
    const simulatedMembreCount = 1000;  
    return of({ count: simulatedMembreCount });
   }

}
*/
import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MembreService {

  membres = [
    { id: 1, nom: 'Diallo' },
    { id: 2, nom: 'Ndiaye' },
    { id: 3, nom: 'Faye' }
  ];

  getMembreCount() {
    return of({ count: this.membres.length });
  }
}
