import { Routes } from '@angular/router';

export const routes: Routes = [
     {
          path: 'tasks',
          loadChildren: () => import('./components/tasks/tasks.module').then(m => m.TasksModule)
     },
     {
          path: '',
          redirectTo: '/tasks',
          pathMatch: 'full'
     }
];
