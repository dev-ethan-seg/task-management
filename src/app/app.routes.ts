import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/pages/login.component').then(m => m.LoginComponent),
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layout/app-layout.component').then(m => m.AppLayoutComponent),
    children: [
      {
        path: 'tasks',
        loadComponent: () =>
          import('./features/tasks/pages/task-list.component').then(m => m.TaskListComponent),
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('./features/projects/pages/project-dashboard.component').then(
            m => m.ProjectDashboardComponent,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/pages/settings.component').then(m => m.SettingsComponent),
      },
    ],
  },
  { path: '**', redirectTo: 'tasks' },
];
