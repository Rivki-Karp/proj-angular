export interface User {
  id: string;
  email: string;
  role: string; // "Admin" | "Student"
  createdAt: Date;
}

// מה שחוזר מה-API לאחר התחברות (בדרך כלל Token + פרטי המשתמש)
export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string; // תואם לשדה ב-User Entity שלך
}

export interface RegisterRequest {
  email: string;
  password: string;
}