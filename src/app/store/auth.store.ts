import { signalStore, withState, withMethods, patchState, withComputed } from '@ngrx/signals';
import { computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/auth.model';
import { AuthService } from '../services/auth.service';

export interface AuthState {
    authData: AuthResponse | null; // מכיל גם token וגם user
    isLoading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    authData: JSON.parse(localStorage.getItem('auth_data') || 'null'),
    isLoading: false,
    error: null,
};

export const AuthStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),

    withComputed(({ authData }) => ({
        isAuthenticated: computed(() => !!authData()),
        // הגישה המעודכנת לפי ה-DTO:
        isAdmin: computed(() => authData()?.user.role === 'Admin'),
        currentUser: computed(() => authData()?.user || null)
    })),

    withMethods((store, authService = inject(AuthService), router = inject(Router)) => ({
        login: rxMethod<LoginRequest>(
            pipe(
                tap(() => patchState(store, { isLoading: true, error: null })),
                switchMap((credentials) =>
                    authService.login(credentials).pipe(
                        tapResponse({
                            next: (response: AuthResponse) => {
                                patchState(store, { authData: response, isLoading: false });
                                localStorage.setItem('auth_token', response.token);
                                localStorage.setItem('auth_data', JSON.stringify(response));
                                router.navigate(['/courses']);
                            },
                            error: (err: any) => {
                                patchState(store, {
                                    error: err.message || 'Login failed',
                                    isLoading: false
                                });
                            },
                        })
                    )
                )
            )
        ),
        register: rxMethod<RegisterRequest>(
            pipe(
                tap(() => patchState(store, { isLoading: true, error: null })),
                switchMap((userData) =>
                    authService.register(userData).pipe(
                        tapResponse({
                            next: (response: AuthResponse) => {
                                patchState(store, { authData: response, isLoading: false });
                                localStorage.setItem('auth_token', response.token);
                                localStorage.setItem('auth_data', JSON.stringify(response));
                                router.navigate(['/courses']); // מעבר לקטלוג מיד אחרי הרשמה
                            },
                            error: (err: any) => {
                                patchState(store, {
                                    error: err.message || 'Registration failed',
                                    isLoading: false
                                });
                            },
                        })
                    )
                )
            )
        ),
        logout() {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('auth_data');
            patchState(store, { authData: null });
            router.navigate(['/login']);
        }
    }))
);