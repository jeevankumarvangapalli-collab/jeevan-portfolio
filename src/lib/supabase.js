import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL;
const rawAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabaseUrl = typeof rawUrl === 'string' ? rawUrl.trim() : '';
const supabaseAnonKey = typeof rawAnonKey === 'string' ? rawAnonKey.trim() : '';

function isValidSupabaseUrl(value) {
  try {
    const parsed = new URL(value);
    const isLocalHttp =
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');
    return parsed.protocol === 'https:' || isLocalHttp;
  } catch {
    return false;
  }
}

/**
 * Frontend safety guard: refuses Supabase secret / service_role keys
 * if accidentally placed in a VITE_ environment variable.
 * Inspects only key prefix / JWT role claim and never logs the key.
 */
function isUnsafeSecretKey(key) {
  if (key.startsWith('sb_secret_')) return true;

  const parts = key.split('.');
  if (parts.length === 3 && typeof atob === 'function') {
    try {
      const normalized = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), '=');
      const payload = JSON.parse(atob(padded));
      return payload?.role === 'service_role';
    } catch {
      return false;
    }
  }

  return false;
}

function validateConfig() {
  const missing = [];
  if (!supabaseUrl) missing.push('VITE_SUPABASE_URL');
  if (!supabaseAnonKey) missing.push('VITE_SUPABASE_ANON_KEY');

  if (missing.length > 0) {
    return `Missing Supabase environment variable(s): ${missing.join(', ')}. Add them to your local .env file (see .env.example) and restart the dev server.`;
  }

  if (!isValidSupabaseUrl(supabaseUrl)) {
    return 'Invalid VITE_SUPABASE_URL. Expected an https:// Supabase project URL (or http://localhost for local development).';
  }

  if (isUnsafeSecretKey(supabaseAnonKey)) {
    return 'Unsafe key detected in VITE_SUPABASE_ANON_KEY. Never use a service_role or secret key in frontend code — use the public anon/publishable key only.';
  }

  return null;
}

export const supabaseConfigError = validateConfig();
export const isSupabaseConfigured = supabaseConfigError === null;

if (supabaseConfigError && import.meta.env.DEV) {
  console.warn(`[Supabase] ${supabaseConfigError}`);
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;

/**
 * Returns the initialized Supabase client or throws a clear configuration error.
 * Useful for future database or API calls so misconfiguration fails explicitly.
 */
export function getSupabaseClient() {
  if (!supabase) {
    throw new Error(supabaseConfigError || 'Supabase client is not configured.');
  }
  return supabase;
}
