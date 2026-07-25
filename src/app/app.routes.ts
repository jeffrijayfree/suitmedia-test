import { Routes } from '@angular/router';
import { IdeasComponent } from './ideas/ideas.component';
import { BlankComponent } from './blank/blank.component';

export const routes: Routes = [
  { path: '', redirectTo: 'ideas', pathMatch: "full" },
  { path: 'ideas', component: IdeasComponent },
  { path: ':page', component: BlankComponent },
  { path: '**', redirectTo: 'ideas' }
];
