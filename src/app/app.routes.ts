import { LoginComponent } from './login/login.component'; 
import { DashboardComponent } from './dashboard/dashboard.component';
import { AppComponent } from './app.component';
import { Routes } from '@angular/router';
import { membreComponent } from './membre/membre.component';
import { PrestationComponent } from './prestation/prestation.component';
import { CotisationComponent } from  './cotisation/cotisation.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  { path: 'login', component: LoginComponent },  
  { path: '', component: AppComponent, children: [  
    { path: 'dashboard', component: DashboardComponent },
    { path: 'membre', component: membreComponent },
    { path: 'cotisation', component: CotisationComponent },
     { path: 'prestation', component: PrestationComponent },
    
  ]},
  { path: '**', redirectTo: '/login' } ,
  
 
];