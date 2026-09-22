/**
 * authApi.js
 * Authentication API functions for the FastAPI backend.
 *
 * Endpoint used: POST /api/auth/login
 * Payload      : { email, password, role }
 * Response     : { access_token, user }
 */

import { apiRequest } from './api';

/**
 * Log in a user via the backend authentication endpoint.
 *
 * @param {string} email    - User's campus email address
 * @param {string} password - User's password
 * @param {string} role     - One of: "user" | "organizer" | "admin"
 * @returns {Promise<{ access_token: string, user: Object }>}
 * @throws  {Error} with the server's error detail on failure
 */
export async function loginUser(email, password, role) {
  const data = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, role })
  });

  return data; // { access_token, user }
}
