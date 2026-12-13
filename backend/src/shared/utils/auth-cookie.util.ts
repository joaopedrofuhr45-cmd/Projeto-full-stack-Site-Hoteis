import { CookieOptions } from 'express';

export const AUTH_COOKIE_NAME = 'access_token';

// 1 dia — mesmo prazo de expiração do JWT
export const AUTH_COOKIE_MAX_AGE_MS = 24 * 60 * 60 * 1000;

export function authCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: AUTH_COOKIE_MAX_AGE_MS,
  };
}

export function clearAuthCookieOptions(): CookieOptions {
  const { maxAge, ...options } = authCookieOptions();
  return options;
}
