import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Copilot } from './features/copilot/copilot';

export const routes: Routes = [
  { path: '', redirectTo: 'copilot', pathMatch: 'full' },
  { path: 'home', component: Home },  
  { path: 'copilot', component: Copilot },
];
