import {
  isSupabaseConfigured,
  supabase,
  supabaseConfigError,
} from '../lib/supabase';

export const ENQUIRY_STATUSES = ['New', 'Contacted', 'In Progress', 'Completed'];

/**
 * Designated admin identifier used purely as a client-side UX guard
 * (defense-in-depth). Actual security is enforced exclusively in Postgres
 * via Row Level Security + public.admin_users + public.is_admin().
 */
export const ADMIN_USER_UUID =
  (typeof import.meta.env.VITE_ADMIN_UUID === 'string' && import.meta.env.VITE_ADMIN_UUID.trim()) ||
  '08721998-f926-4bbc-8449-5370b1b8c4c7';

export const STATUS_BADGE_STYLES = {
  New: 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#DDD6FE]',
  Contacted: 'border-[#3B82F6]/40 bg-[#3B82F6]/15 text-[#BFDBFE]',
  'In Progress': 'border-amber-400/35 bg-amber-400/12 text-amber-200',
  Completed: 'border-emerald-400/35 bg-emerald-500/12 text-emerald-200',
};

function requireClient() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(supabaseConfigError || 'Supabase client is not configured.');
  }
  return supabase;
}

/**
 * Verifies admin access with two layers:
 * 1) Fast UX check comparing session.user.id against the configured ADMIN_USER_UUID.
 * 2) Authoritative server-side check via public.is_admin() RPC (backed by RLS).
 *
 * Returns { authorized, unauthorizedUser, migrationMissing, message }.
 * Fails closed whenever either layer does not pass.
 */
export async function checkAdminAccess(session) {
  const userId = session?.user?.id || '';

  if (!userId || userId.toLowerCase() !== ADMIN_USER_UUID.toLowerCase()) {
    return {
      authorized: false,
      unauthorizedUser: true,
      migrationMissing: false,
      message: 'Access denied. This account is not the authorized administrator.',
    };
  }

  const client = requireClient();
  const { data, error } = await client.rpc('is_admin');

  if (error) {
    const code = error.code || '';
    const msg = error.message || '';
    const rpcMissing =
      code === '42883' ||
      code === 'PGRST202' ||
      /could not find the function.*is_admin/i.test(msg);

    if (rpcMissing) {
      return {
        authorized: false,
        unauthorizedUser: false,
        migrationMissing: true,
        message:
          'Database RLS migration not applied yet. Run supabase/migrations/20261230_admin_rls_and_status.sql in your Supabase SQL Editor to activate public.is_admin() and strict RLS policies.',
      };
    }

    return {
      authorized: false,
      unauthorizedUser: false,
      migrationMissing: false,
      message: msg || 'Unable to verify admin authorization.',
    };
  }

  if (data !== true) {
    return {
      authorized: false,
      unauthorizedUser: true,
      migrationMissing: false,
      message:
        'Access denied. This account is not registered in public.admin_users.',
    };
  }

  return {
    authorized: true,
    unauthorizedUser: false,
    migrationMissing: false,
    message: null,
  };
}

export async function fetchEnquiries() {
  const client = requireClient();

  const { data, error } = await client
    .from('client_enquiries')
    .select('id, full_name, email, project_type, budget, description, status, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    const code = error.code || '';
    const msg = error.message || '';
    if (code === '42703' || code === 'PGRST204' || /column .*status.* does not exist/i.test(msg)) {
      const err = new Error(
        'The status column is missing on public.client_enquiries. Run supabase/migrations/20261230_admin_rls_and_status.sql in Supabase SQL Editor.'
      );
      err.migrationMissing = true;
      throw err;
    }
    throw new Error(msg || 'Failed to load enquiries from Supabase.');
  }

  return (data || []).map((row) => ({
    ...row,
    status: ENQUIRY_STATUSES.includes(row.status) ? row.status : 'New',
  }));
}

export async function updateEnquiryStatus(id, status) {
  if (!ENQUIRY_STATUSES.includes(status)) {
    throw new Error('Invalid status value.');
  }

  const client = requireClient();
  const { error } = await client
    .from('client_enquiries')
    .update({ status })
    .eq('id', id);

  if (error) {
    throw new Error(error.message || 'Failed to update enquiry status.');
  }
}

export async function deleteEnquiry(id) {
  const client = requireClient();
  const { error } = await client
    .from('client_enquiries')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message || 'Failed to delete enquiry.');
  }
}

/**
 * RFC-4180 CSV escaping with spreadsheet formula-injection neutralization.
 * Prevents untrusted client input starting with =, +, -, @, tab, or CR from
 * executing formulas when opened in Excel or Google Sheets.
 */
export function escapeCsvCell(value) {
  const raw = value == null ? '' : String(value);
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function buildEnquiriesCsv(rows) {
  const headers = [
    'ID',
    'Client Name',
    'Email',
    'Project Type',
    'Budget',
    'Status',
    'Description',
    'Submitted At',
  ];

  const lines = [headers.map(escapeCsvCell).join(',')];
  rows.forEach((row) => {
    lines.push(
      [
        row.id,
        row.full_name,
        row.email,
        row.project_type,
        row.budget,
        row.status,
        row.description,
        row.created_at,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
  });

  // Prefix UTF-8 BOM for clean Excel character handling
  return `\uFEFF${lines.join('\r\n')}`;
}

export function downloadEnquiriesCsv(rows) {
  const csv = buildEnquiriesCsv(rows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);

  const link = document.createElement('a');
  link.href = url;
  link.download = `client-enquiries-${dateStamp}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
