

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../shared/navbar/navbar.component';

declare var window: any;

@Component({
  selector: 'app-membre',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NavbarComponent],
  templateUrl: './membre.component.html',
  styleUrls: ['./membre.component.css']
})
export class membreComponent implements OnInit {

  selectedmembre: any = {
    prenom: '',
    nom: '',
    dateNaissance: '',
    telephone: '',
    adresse: '',
    antenne: '',
    
  };

  membreList = [
    { id: 1, matricule: 'ET101', prenom: 'Ndiaye',nom: 'Adeline', dateNaissance: 30/1/2023, telephone: 77444444,adresse: 'Sare', antenne: 'MYF'},
    { id: 1, matricule: 'ET101',  prenom: 'Ndiaye',nom: 'Adeline', dateNaissance: 30/1/2023, telephone: 77444444,adresse: 'Sare', antenne: 'MYF'},
  ];

  selectedFile: File | null = null;

  constructor() {}

  ngOnInit(): void {}

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }
  //Fonction pour générer le matricule
  generateMatricule(): string {
  const year = new Date().getFullYear();
  const nextNumber = this.membreList.length + 1;
  return `MYF-${year}-${nextNumber.toString().padStart(4, '0')}`;
}


  createmembre(): void {
    const newmembre = {
      ...this.selectedmembre,
      id: this.membreList.length + 1,
      matricule: this.generateMatricule()
    };
    this.membreList.push(newmembre);
    this.resetSelectedmembre();
  }

  editmembre(membre: any): void {
    this.selectedmembre = { ...membre };
  }

  updatemembre(): void {
    const index = this.membreList.findIndex(e => e.id === this.selectedmembre.id);
    if (index !== -1) {
      this.membreList[index] = { ...this.selectedmembre };
      this.resetSelectedmembre();
    }
  }

  deletemembre(id: number): void {
    this.membreList = this.membreList.filter(a => a.id !== id);
  }

  resetSelectedmembre(): void {
    this.selectedmembre = {
    prenom: '',
    nom: '',
    dateNaissance: '',
    telephone: '',
    adresse: '',
    antenne: '',
    };
  }

  openModal(): void {
    const modal = new window.bootstrap.Modal(
      document.getElementById('membre')
    );
    modal.show();
  }
  closeModal(): void {
    const modal = new window.bootstrap.Modal(
      document.getElementById('membre')
    );
    modal.hide();
  }

  

  //Pour gérer les ayants droit
selectedMembre: any = null;
ayantDroitForm: any = {};
ayantDroitList: any[] = [];
isEditAyantDroit = false;
onGererAyantsDroit(membre: any): void {
  this.selectedMembre = membre;
  this.loadAyantsDroit(membre.id);
  this.openAyantDroitModal();
}
loadAyantsDroit(membreId: number): void {
  this.ayantDroitList = [
    { id: 1, membreId, prenom: 'Aminata',nom: 'Diallo', lien: 'Épouse', age: 32 },
    { id: 2, membreId,  prenom: 'Ibrahima', nom: 'Diallo',lien: 'Enfant', age: 8 }
  ];
}
ayantDroitModal: any;
/*
openAyantDroitModal(): void {
  const modalE = document.getElementById('ayantDroitModal');
  if (modalE) {
    const modal = new (window as any).bootstrap.Modal(modalE);
    modal.show();
  }
}*/
openAyantDroitModal(): void {
  const modalE = document.getElementById('ayantDroitModal');
  if (modalE) {
    if (!this.ayantDroitModal) {
      this.ayantDroitModal = new window.bootstrap.Modal(modalE, {
        backdrop: 'static',
        keyboard: false
      });
    }
    this.ayantDroitModal.show();
  }
}

closeAyantDroitModal(): void {
  if (this.ayantDroitModal) {
    this.ayantDroitModal.hide();
  }

  
}


//Enregistrer ayant droit
saveAyantDroit(): void {
  if (this.isEditAyantDroit) {
    this.isEditAyantDroit = false;
  } else {
    this.ayantDroitForm.id = Date.now();
    this.ayantDroitForm.membreId = this.selectedMembre.id;
    this.ayantDroitList.push({ ...this.ayantDroitForm });
  }
  this.ayantDroitForm = {};
}
//Modifier ayant droit
editAyantDroit(a: any): void {
  this.ayantDroitForm = { ...a };
  this.isEditAyantDroit = true;
}

//Supprimer ayant droit
deleteAyantDroit(id: number): void {
  this.ayantDroitList = this.ayantDroitList.filter(a => a.id !== id);
}


}


