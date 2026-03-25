import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

   
  {
    
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)

  },
  {
    path: 'register',
    loadComponent: () => import('./auth/register/register.component').then(m => m.RegisterComponent)
  },

  // Protected routes
   {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]

  },

  {
    path: 'tasks',
    loadComponent: () => import('./task/task-list/task-list.component').then(m => m.TaskListComponent),
    canActivate: [authGuard]
  },

 

  { 
    path: '', 
    redirectTo: 'dashboard', 
    pathMatch: 'full'
    
  }


];
