import { Routes } from '@angular/router';
import { TermsComponent } from './pages/terms/terms.component';

export const routes: Routes = [
  { path: '', redirectTo: 'terms', pathMatch: 'full' },
  { path: 'terms', component: TermsComponent },
  { path: '**', redirectTo: 'terms' },
];