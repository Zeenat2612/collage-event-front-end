/**
 * api.js
 * Reusable fetch helper for all FastAPI backend calls.
 *
 * Base URL  : http://127.0.0.1:8000
 * Auth      : Bearer token read from localStorage key "access_token"
 * On error  : throws an Error with the server's detail message (or HTTP status text)
 */

const API_BASE_URL = 'http://127.0.0.1:8000';

/**
 * Core request helper.
 *
 * @param {string} endpoint  - Path relative to API_BASE_URL, e.g. "/api/auth/login"
 * @param {RequestInit} [options] - Standard fetch options (method, body, headers …)
 * @returns {Promise<any>}   - Parsed JSON response body
 * @throws  {Error}          - Error whose message is the backend "detail" or status text
 */
export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('access_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  // Try to parse JSON regardless of ok/error so we can surface backend messages
  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    // FastAPI typically puts the human-readable message in data.detail
    const message =
      (data && (data.detail || data.message)) ||
      `Request failed: ${response.status} ${response.statusText}`;
    throw new Error(message);
  }

  return data;
}

export default apiRequest;
