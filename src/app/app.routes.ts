// import { Routes } from '@angular/router';

// export const routes: Routes = [];

import { Routes } from '@angular/router';
import { CarrierListComponent } from './components/CarrierList/CarrierList';



export const routes: Routes = [
  { path: 'carriers', component: CarrierListComponent },
  { path: '', redirectTo: 'carriers', pathMatch: 'full' }
];
