/**
 * @file auth.service.ts
 * @description Authentication service — handles API calls for login/logout.
 *              Replace the mock implementation with actual API calls when
 *              the backend is ready.
 */

import type { AuthUser, LoginCredentials } from '@/types';

/** Base URL for the ATS-AMF API. Configured via app config / env. */
const API_BASE = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.ats-amf.local';

/**
 * Authenticate a user with the given credentials.
 * @throws {Error} When credentials are invalid or network is unavailable.
 */
export async function loginUser(credentials: LoginCredentials): Promise<AuthUser> {
  // TODO: replace with real endpoint once backend is ready.
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body?.message ?? 'Login gagal. Periksa username dan kata sandi.');
  }

  return response.json() as Promise<AuthUser>;
}

/**
 * Invalidate the current session on the server.
 */
export async function logoutUser(token: string): Promise<void> {
  await fetch(`${API_BASE}/auth/logout`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}
