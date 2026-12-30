import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Download,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { PROJECT_TYPES, SITE_META } from '../../data/portfolioData';
import {
  deleteEnquiry,
  downloadEnquiriesCsv,
  ENQUIRY_STATUSES,
  fetchEnquiries,
  STATUS_BADGE_STYLES,
  updateEnquiryStatus,
} from '../../utils/adminService';
import { MagneticButton } from '../ui/MagneticButton';
import { TechIcon3D } from '../ui/TechIcon3D';

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function AdminDashboard({ userEmail, onSignOut, onBackToPortfolio }) {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [projectTypeFilter, setProjectTypeFilter] = useState('All');
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [expandedRow, setExpandedRow] = useState(null);

  const loadData = useCallback(async (isManual = false) => {
    if (isManual) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const rows = await fetchEnquiries();
      setEnquiries(rows);
    } catch (err) {
      setError(err.message || 'Unable to load enquiries.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData(false);
  }, [loadData]);

  useEffect(() => {
    if (!expandedRow) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setExpandedRow(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedRow]);

  useEffect(() => {
    if (!notice) return undefined;
    const t = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(t);
  }, [notice]);

  const counts = useMemo(() => {
    const map = { All: enquiries.length, New: 0, Contacted: 0, 'In Progress': 0, Completed: 0 };
    enquiries.forEach((row) => {
      if (map[row.status] !== undefined) map[row.status] += 1;
    });
    return map;
  }, [enquiries]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((row) => {
      if (statusFilter !== 'All' && row.status !== statusFilter) return false;
      if (projectTypeFilter !== 'All' && row.project_type !== projectTypeFilter) return false;
      if (!q) return true;
      return [row.full_name, row.email, row.project_type, row.budget, row.description, row.status]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q));
    });
  }, [enquiries, searchQuery, statusFilter, projectTypeFilter]);

  const handleStatusChange = async (id, nextStatus) => {
    const prevRow = enquiries.find((r) => r.id === id);
    if (!prevRow || prevRow.status === nextStatus || updatingId === id) return;

    setUpdatingId(id);
    setError(null);
    setEnquiries((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: nextStatus } : row))
    );

    try {
      await updateEnquiryStatus(id, nextStatus);
      setNotice(`Status updated to "${nextStatus}".`);
    } catch (err) {
      setEnquiries((prev) =>
        prev.map((row) => (row.id === id ? { ...row, status: prevRow.status } : row))
      );
      setError(err.message || 'Could not update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (deletingId === id) return;
    setDeletingId(id);
    setError(null);

    try {
      await deleteEnquiry(id);
      setEnquiries((prev) => prev.filter((row) => row.id !== id));
      setConfirmDeleteId(null);
      setExpandedRow((curr) => (curr?.id === id ? null : curr));
      setNotice('Enquiry deleted.');
    } catch (err) {
      setError(err.message || 'Could not delete enquiry.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleExport = () => {
    if (!filteredRows.length) {
      setError('No enquiries match your current filters to export.');
      return;
    }
    downloadEnquiriesCsv(filteredRows);
    setNotice(`Exported ${filteredRows.length} enquiries to CSV.`);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030306] text-[#F5F5FA]">
      {/* Ambient lighting */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 42% at 15% 12%, rgba(139,92,246,0.14), transparent 68%), radial-gradient(ellipse 46% 42% at 88% 20%, rgba(59,130,246,0.12), transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Top Glass Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#04050B]/82 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 min-w-[42px] items-center justify-center rounded-xl border border-white/[0.16] bg-[#0C0D18] px-2 font-editorial text-xs font-bold">
              <span className="text-accent-gradient">{SITE_META.shortMark}</span>
            </span>
            <div>
              <h1 className="font-display text-sm font-semibold text-white sm:text-base">
                Enquiries Dashboard
              </h1>
              <p className="font-mono text-[10px] text-[#9497B2]">{userEmail}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => loadData(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.03] px-3 py-2 text-xs font-medium text-[#D8DAF0] transition hover:border-[#8B5CF6]/55 hover:text-white disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.03] px-3 py-2 text-xs font-medium text-[#D8DAF0] transition hover:border-white/30 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Portfolio</span>
            </button>

            <MagneticButton
              type="button"
              onClick={onSignOut}
              strength={0.18}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/12 px-3.5 py-2 text-xs font-semibold text-rose-200 transition hover:border-rose-400/60 hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Logout
            </MagneticButton>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10">
        {/* Feedback Banners */}
        <AnimatePresence>
          {error ? (
            <motion.div
              key="admin-error"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              role="alert"
              className="mb-6 flex items-start justify-between gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/12 px-4 py-3.5 text-sm text-rose-100"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                <span>{error}</span>
              </div>
              <button type="button" onClick={() => setError(null)} aria-label="Dismiss error">
                <X className="h-4 w-4 text-rose-200" />
              </button>
            </motion.div>
          ) : null}

          {notice ? (
            <motion.div
              key="admin-notice"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              role="status"
              className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{notice}</span>
              </div>
              <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss notice">
                <X className="h-4 w-4 text-emerald-200" />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* KPI Cards */}
        <section aria-label="Enquiry statistics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Enquiries', value: counts.All, icon: 'Inbox', accent: 'blue' },
            { label: 'New Enquiries', value: counts.New, icon: 'Sparkles', accent: 'purple' },
            { label: 'In Progress', value: counts['In Progress'], icon: 'Workflow', accent: 'blue' },
            { label: 'Completed', value: counts.Completed, icon: 'Layers', accent: 'purple' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-panel hairline-top flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9A9DB8]">
                  {stat.label}
                </p>
                <p className="mt-2 font-editorial text-3xl font-bold text-white">
                  {loading ? '—' : stat.value}
                </p>
              </div>
              <TechIcon3D
                name={stat.icon}
                accent={stat.accent}
                size="sm"
                animateOnScroll={false}
              />
            </div>
          ))}
        </section>

        {/* Search, Filtering & CSV Export Toolbar */}
        <section className="glass-panel mt-7 rounded-3xl p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 lg:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E91AC]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email, type, budget, or notes…"
                aria-label="Search enquiries"
                className="w-full rounded-xl border border-white/[0.1] bg-[#06070D]/90 py-2.5 pl-10 pr-9 text-sm text-white placeholder-[#686B86] transition focus:border-[#8B5CF6]/75 focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E91AC] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Project Type Filter */}
              <select
                value={projectTypeFilter}
                onChange={(e) => setProjectTypeFilter(e.target.value)}
                aria-label="Filter by project type"
                className="rounded-xl border border-white/[0.1] bg-[#06070D]/90 px-3.5 py-2.5 text-xs font-medium text-[#F5F5FA] focus:border-[#8B5CF6]/75 focus:outline-none"
              >
                <option value="All" className="bg-[#0B0D16]">All Project Types</option>
                {PROJECT_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-[#0B0D16]">
                    {type}
                  </option>
                ))}
              </select>

              {/* Export CSV */}
              <button
                type="button"
                onClick={handleExport}
                disabled={loading || filteredRows.length === 0}
                className="hover-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Export CSV ({filteredRows.length})
              </button>
            </div>
          </div>

          {/* Status Filter Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
            {['All', ...ENQUIRY_STATUSES].map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition ${
                    active
                      ? 'border-[#8B5CF6]/55 bg-gradient-to-r from-[#8B5CF6]/25 to-[#3B82F6]/20 text-white'
                      : 'border-white/[0.08] bg-white/[0.02] text-[#9A9DB8] hover:border-white/20 hover:text-white'
                  }`}
                >
                  {status} <span className="ml-1 opacity-70">{counts[status] ?? 0}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Enquiries Listing */}
        <section className="mt-7">
          {loading ? (
            <div className="glass-panel flex flex-col items-center justify-center rounded-3xl py-20">
              <Loader2 className="h-7 w-7 animate-spin text-[#A78BFA]" aria-hidden="true" />
              <p className="mt-3 font-mono text-xs text-[#9A9DB8]">Loading enquiries…</p>
            </div>
          ) : filteredRows.length === 0 ? (
            <div className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-20 text-center">
              <Inbox className="h-10 w-10 text-[#6F728F]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-lg font-semibold text-white">
                No matching enquiries
              </h2>
              <p className="mt-1.5 max-w-sm text-sm text-[#9A9DB8]">
                {enquiries.length === 0
                  ? 'New enquiries submitted through your portfolio contact form will appear here.'
                  : 'Try clearing your search or status filter to view more enquiries.'}
              </p>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="glass-panel hidden overflow-hidden rounded-3xl lg:block">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-white/[0.08] bg-[#080A12]/80 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8E91AC]">
                      <tr>
                        <th className="px-5 py-4">Client</th>
                        <th className="px-5 py-4">Project Type</th>
                        <th className="px-5 py-4">Budget</th>
                        <th className="px-5 py-4">Description</th>
                        <th className="px-5 py-4">Date</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {filteredRows.map((row) => (
                        <tr key={row.id} className="align-top transition hover:bg-white/[0.02]">
                          <td className="px-5 py-4">
                            <p className="font-semibold text-white">{row.full_name}</p>
                            <a
                              href={`mailto:${row.email}`}
                              className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-[#93C5FD] hover:underline"
                            >
                              <Mail className="h-3 w-3" aria-hidden="true" />
                              {row.email}
                            </a>
                          </td>
                          <td className="px-5 py-4 font-mono text-xs text-[#D3D6EA]">
                            {row.project_type}
                          </td>
                          <td className="px-5 py-4 font-mono text-xs text-[#B8BCD2]">
                            {row.budget || '—'}
                          </td>
                          <td className="max-w-[280px] px-5 py-4">
                            <p className="line-clamp-2 text-xs leading-relaxed text-[#A8AAC2]">
                              {row.description}
                            </p>
                            {row.description?.length > 100 ? (
                              <button
                                type="button"
                                onClick={() => setExpandedRow(row)}
                                className="mt-1 font-mono text-[10px] text-[#C4B5FD] hover:underline"
                              >
                                Read full
                              </button>
                            ) : null}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 font-mono text-[11px] text-[#8E91AC]">
                            {formatDate(row.created_at)}
                          </td>
                          <td className="px-5 py-4">
                            <select
                              value={row.status}
                              disabled={updatingId === row.id}
                              onChange={(e) => handleStatusChange(row.id, e.target.value)}
                              aria-label={`Status for ${row.full_name}`}
                              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium focus:outline-none disabled:opacity-60 ${
                                STATUS_BADGE_STYLES[row.status] || STATUS_BADGE_STYLES.New
                              }`}
                            >
                              {ENQUIRY_STATUSES.map((s) => (
                                <option key={s} value={s} className="bg-[#0B0D16] text-white">
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-5 py-4 text-right">
                            {confirmDeleteId === row.id ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={deletingId === row.id}
                                  onClick={() => handleDelete(row.id)}
                                  className="rounded-lg border border-rose-500/50 bg-rose-500/20 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-rose-100 hover:bg-rose-500/35 disabled:opacity-50"
                                >
                                  {deletingId === row.id ? '…' : 'Confirm'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="rounded-lg border border-white/15 px-2 py-1 font-mono text-[10.5px] text-[#CBD0E6] hover:text-white"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(row.id)}
                                aria-label={`Delete enquiry from ${row.full_name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-[#9A9DB8] transition hover:border-rose-500/45 hover:bg-rose-500/12 hover:text-rose-200"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile / Tablet Stacked Cards */}
              <div className="space-y-4 lg:hidden">
                {filteredRows.map((row) => (
                  <article key={row.id} className="glass-panel rounded-2xl p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-white">
                          {row.full_name}
                        </h3>
                        <a
                          href={`mailto:${row.email}`}
                          className="mt-0.5 inline-flex items-center gap-1 break-all font-mono text-[11px] text-[#93C5FD]"
                        >
                          <Mail className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {row.email}
                        </a>
                      </div>
                      <span className="font-mono text-[10px] text-[#8E91AC]">
                        {formatDate(row.created_at)}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-lg border border-white/[0.1] bg-[#121524] px-2.5 py-1 font-mono text-[10.5px] text-[#D8DAF0]">
                        {row.project_type}
                      </span>
                      <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-[#A8AAC2]">
                        {row.budget || 'Flexible'}
                      </span>
                    </div>

                    <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#B8BCD2]">
                      {row.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5">
                      <select
                        value={row.status}
                        disabled={updatingId === row.id}
                        onChange={(e) => handleStatusChange(row.id, e.target.value)}
                        aria-label={`Status for ${row.full_name}`}
                        className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium focus:outline-none ${
                          STATUS_BADGE_STYLES[row.status] || STATUS_BADGE_STYLES.New
                        }`}
                      >
                        {ENQUIRY_STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-[#0B0D16] text-white">
                            {s}
                          </option>
                        ))}
                      </select>

                      {confirmDeleteId === row.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={deletingId === row.id}
                            onClick={() => handleDelete(row.id)}
                            className="rounded-lg border border-rose-500/50 bg-rose-500/20 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-rose-100"
                          >
                            {deletingId === row.id ? '…' : 'Confirm'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-lg border border-white/15 px-2 py-1 font-mono text-[10.5px] text-[#CBD0E6]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(row.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10.5px] text-[#A4A7BE] hover:border-rose-500/45 hover:text-rose-200"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      </main>

      {/* Full Description Modal */}
      <AnimatePresence>
        {expandedRow ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedRow(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-detail-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel hairline-top w-full max-w-xl rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 id="enquiry-detail-title" className="font-display text-xl font-bold text-white">
                    {expandedRow.full_name}
                  </h2>
                  <p className="mt-0.5 font-mono text-xs text-[#93C5FD]">{expandedRow.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedRow(null)}
                  aria-label="Close enquiry detail"
                  className="rounded-full border border-white/15 p-2 text-[#CBD0E6] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-lg border border-white/10 bg-[#121524] px-2.5 py-1 font-mono text-[11px] text-[#E0E2F2]">
                  {expandedRow.project_type}
                </span>
                <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#A8AAC2]">
                  {expandedRow.budget || 'Flexible'}
                </span>
                <span className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${STATUS_BADGE_STYLES[expandedRow.status] || STATUS_BADGE_STYLES.New}`}>
                  {expandedRow.status}
                </span>
              </div>
              <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-[#D8DAF0]">
                {expandedRow.description}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
