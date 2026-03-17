import { Routes } from '@angular/router';
import { authGuard ,adminGuard,publicGuard} from './guards/auth.guard';


export const routes: Routes = [
  // --- נתיבים ציבוריים ---
  {
    path: 'auth',
    canActivate: [publicGuard], 
    children: [
      { 
        path: 'login', 
        loadComponent: () => import('./components/login/login').then(m => m.LoginComponent) 
      },
      { 
        path: 'register', 
        loadComponent: () => import('./components/register/register').then(m => m.RegisterComponent) 
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ]
  },

  {
    path: 'courses',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./components/course-card/course-card').then(m => m.CourseCardComponent)
      },
      // {
      //   path: 'my-courses',
      //   loadComponent: () => import('./components/my-courses/my-courses').then(m => m.MyCoursesComponent)
      // }
    ]
  },

  // // --- נתיבי ניהול (אדמין בלבד) ---
  // {
  //   path: 'admin',
  //   canActivate: [authGuard, adminGuard], // חייב להיות גם מחובר וגם אדמין
  //   loadComponent: () => import('./components/admin-layout/admin-layout').then(m => m.AdminLayoutComponent),
  //   children: [
  //     {
  //       path: 'manage',
  //       loadComponent: () => import('./components/course-management/course-management').then(m => m.CourseManagementComponent)
  //     },
  //     { path: '', redirectTo: 'manage', pathMatch: 'full' }
  //   ]
  // },

  // --- ניתובים כלליים ---
  // { path: '', redirectTo: 'courses', pathMatch: 'full' },
  { path: '**', redirectTo: 'auth/login' }
];