/**
 * Public, non-secret runtime configuration read from Vite env variables.
 * Define values in `.env` (see `.env.example`).
 */
export const CONTACT_EMAIL = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim();
