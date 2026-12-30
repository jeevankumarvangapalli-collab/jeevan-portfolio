import {
  isSupabaseConfigured,
  supabase,
  supabaseConfigError,
} from '../lib/supabase';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Reports whether the Supabase contact backend is configured.
 * Note: Never exposes credentials or queries private enquiries.
 */
export function isContactBackendReady() {
  return isSupabaseConfigured && Boolean(supabase);
}

/**
 * Maps Supabase / PostgREST errors to clear, helpful user-facing messages
 * without leaking secrets or internal stack traces.
 */
function formatSupabaseError(error) {
  const code = error?.code || '';
  const msg = typeof error?.message === 'string' ? error.message : '';

  if (code === '42501' || /row-level security/i.test(msg)) {
    return 'Submission was blocked by database security policy (RLS). Please verify that anonymous INSERT is allowed on public.client_enquiries, or reach out via Email or WhatsApp.';
  }

  if (code === '42P01' || code === 'PGRST205' || /relation .*client_enquiries.* does not exist/i.test(msg)) {
    return 'The enquiry table (public.client_enquiries) was not found in Supabase. Please create the table and try again, or contact directly via Email or WhatsApp.';
  }

  if (code === 'PGRST204' || /column .* does not exist/i.test(msg)) {
    return 'Database column mismatch on public.client_enquiries. Expected full_name, email, project_type, budget, description, and status.';
  }

  if (code === '23502' || code === '23514' || code === '22P02') {
    return 'One or more fields did not meet the database validation rules. Please review your inputs and try again.';
  }

  if (/failed to fetch|networkerror|fetch failed/i.test(msg)) {
    return 'Unable to reach Supabase right now. Check your internet connection and try again, or use Email / WhatsApp.';
  }

  return msg
    ? `Unable to save your enquiry right now: ${msg}`
    : 'Unable to save your enquiry right now. Please try again or reach out directly via Email or WhatsApp.';
}

/**
 * Validates and inserts a client enquiry into public.client_enquiries.
 * Intentionally omits .select() so anonymous visitors only need INSERT
 * permission under RLS and private enquiries are never returned to the client.
 *
 * Returns:
 *   { status: 'sent', message }
 *   { status: 'unconfigured', message }
 *   { status: 'error', message, code? }
 */
export async function submitEnquiry(payload) {
  if (!isSupabaseConfigured || !supabase) {
    return {
      status: 'unconfigured',
      message:
        supabaseConfigError ||
        'Supabase is not configured yet, so this enquiry has not been saved. You can copy it below or reach out via Email or WhatsApp.',
    };
  }

  const row = {
    full_name: String(payload?.fullName ?? '').trim(),
    email: String(payload?.email ?? '').trim(),
    project_type: String(payload?.projectType ?? '').trim(),
    budget: String(payload?.budget ?? '').trim(),
    description: String(payload?.description ?? '').trim(),
    status: 'New',
  };

  if (row.full_name.length < 2 || !EMAIL_PATTERN.test(row.email) || !row.project_type || row.description.length < 15) {
    return {
      status: 'error',
      code: 'CLIENT_VALIDATION',
      message: 'Please complete all required fields with a valid email address and project description.',
    };
  }

  try {
    const { error } = await supabase
      .from('client_enquiries')
      .insert(row);

    if (error) {
      return {
        status: 'error',
        code: error.code || 'SUPABASE_ERROR',
        message: formatSupabaseError(error),
      };
    }

    return {
      status: 'sent',
      message:
        'Your enquiry has been saved securely. Thank you for reaching out — I will review your project details and respond soon.',
    };
  } catch (err) {
    return {
      status: 'error',
      code: 'NETWORK_ERROR',
      message: formatSupabaseError(err),
    };
  }
}
