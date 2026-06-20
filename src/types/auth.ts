/**
 * @file auth.ts
 * @description Authentication-related TypeScript type definitions.
 */

/** Payload sent to the login endpoint. */
export interface LoginCredentials {
  username: string;
  password: string;
  rememberMe?: boolean;
}

/** Authenticated user data returned from the API. */
export interface AuthUser {
  id: string;
  username: string;
  displayName: string;
  role: UserRole;
  token: string;
}

/** Application user roles. */
export type UserRole = 'admin' | 'operator' | 'viewer';

/** Shape of the auth context value. */
export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}
