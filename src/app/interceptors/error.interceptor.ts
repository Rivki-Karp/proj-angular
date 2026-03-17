import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthStore } from '../store/auth.store';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authStore = inject(AuthStore);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authStore.logout();
      }

      // כאן אפשר להוסיף לוגיקה ל-Toast (הודעה קופצת)
      const errorMessage = error.error?.message || 'An unknown error occurred';
      
      return throwError(() => new Error(errorMessage));
    })
  );
};