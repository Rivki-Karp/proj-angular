import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthStore } from '../store/auth.store';

export const authGuard: CanActivateFn = () => {
  const store = inject(AuthStore);
  const router = inject(Router);

  if (store.isAuthenticated()) {
    return true;
  }

  return router.parseUrl('/login');
};

export const adminGuard: CanActivateFn = () => {
  const store = inject(AuthStore);
  const router = inject(Router);

  if (store.isAdmin()) {
    return true;
  }
debugger;
  return router.parseUrl('/courses'); 
};
export const publicGuard: CanActivateFn = () => {
  const store = inject(AuthStore);
  const router = inject(Router);
debugger;
  if (store.isAuthenticated()) {
    return router.parseUrl('/courses');
  }
  return true;
};