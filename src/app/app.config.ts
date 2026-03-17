import { ApplicationConfig, APP_INITIALIZER } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';
import { errorInterceptor } from './interceptors/error.interceptor';
import { AuthStore } from './store/auth.store';
import { CourseStore } from './store/course.store';

// export function initializeApp(authStore: any, courseStore: any) {
//   return () => {
//     if (authStore.isAuthenticated()) {
//       courseStore.loadMyCourses(); 
//     }
//     return Promise.resolve();
//   };
// }

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),
    // {
    //   provide: APP_INITIALIZER,
    //   useFactory: initializeApp,
    //   deps: [AuthStore, CourseStore], 
    //   multi: true
    // }
  ]
};