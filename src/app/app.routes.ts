import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'one', pathMatch: 'full' },
    { path: 'one', loadComponent: () => import('./component/one/one').then(c => c.One) },
    { path: 'two', loadComponent: () => import('./component/two/two').then(c => c.Two) },
    { path: 'three', loadComponent: () => import('./component/three/three').then(c => c.Three) },

];
