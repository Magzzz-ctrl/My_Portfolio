import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCheck,
  Clock,
  Eye,
  EyeOff,
  Inbox,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Reply,
  Search,
  Trash2,
} from 'lucide-react';

const STATUS_META = {
  new: {
    label: 'New',
    badgeClass: 'bg-indigo-50 text-[#4F46E5] border-indigo-200',
    dotClass: 'bg-[#4F46E5]',
  },
  read: {
    label: 'Read',
    badgeClass: 'bg-gray-100 text-gray-700 border-gray-200',
    dotClass: 'bg-gray-400',
  },
  replied: {
    label: 'Replied',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-500',
  },
};

function formatTimestamp(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return '';
  }
}

export default function AdminPortal({ ownerName = 'Nagesha H' }) {
  const [authState, setAuthState] = useState('checking'); // checking | unconfigured | locked | ready
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    newCount: 0,
    readCount: 0,
    repliedCount: 0,
    last7Days: 0,
    totalVisits: 0,
  });
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState('');
  const [actionBusyId, setActionBusyId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const checkSession = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/session', { credentials: 'same-origin' });
      if (!res.ok) {
        setAuthState('locked');
        return;
      }
      const data = await res.json();
      if (!data.configured) {
        setAuthState('unconfigured');
      } else if (data.authenticated) {
        setAuthState('ready');
      } else {
        setAuthState('locked');
      }
    } catch {
      setAuthState('locked');
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchMessages = useCallback(async () => {
    setLoadingList(true);
    setListError('');
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (searchQuery) params.set('q', searchQuery);

      const res = await fetch(`/api/admin/messages?${params.toString()}`, {
        credentials: 'same-origin',
      });

      if (res.status === 401) {
        setAuthState('locked');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setListError(data.error || 'Unable to load messages.');
        return;
      }

      const items = Array.isArray(data.messages) ? data.messages : [];
      setMessages(items);
      if (data.stats) setStats(data.stats);
      setSelectedId((prev) =>
        items.some((m) => m.id === prev) ? prev : items[0]?.id || null
      );
    } catch {
      setListError('Could not connect to server. Please try again.');
    } finally {
      setLoadingList(false);
    }
  }, [statusFilter, searchQuery]);

  useEffect(() => {
    if (authState === 'ready') {
      fetchMessages();
    }
  }, [authState, fetchMessages]);

  async function handleLogin(e) {
    e.preventDefault();
    if (!password.trim() || loginLoading) return;
    setLoginLoading(true);
    setLoginError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || 'Login failed.');
        if (res.status === 503) setAuthState('unconfigured');
        return;
      }
      setPassword('');
      setAuthState('ready');
    } catch {
      setLoginError('Unable to reach server.');
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'same-origin',
      });
    } finally {
      setMessages([]);
      setSelectedId(null);
      setConfirmDeleteId(null);
      setAuthState('locked');
    }
  }

  async function handleStatusChange(id, nextStatus) {
    if (!id || actionBusyId) return;
    setActionBusyId(id);
    setListError('');
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.status === 401) {
        setAuthState('locked');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setListError(data.error || 'Failed to update status.');
        return;
      }
      await fetchMessages();
    } catch {
      setListError('Network error while updating status.');
    } finally {
      setActionBusyId(null);
    }
  }

  async function handleDelete(id) {
    if (!id || actionBusyId) return;
    setActionBusyId(id);
    setListError('');
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      if (res.status === 401) {
        setAuthState('locked');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setListError(data.error || 'Failed to delete message.');
        return;
      }
      setConfirmDeleteId(null);
      await fetchMessages();
    } catch {
      setListError('Network error while deleting message.');
    } finally {
      setActionBusyId(null);
    }
  }

  const selectedMessage = messages.find((m) => m.id === selectedId) || null;

  if (authState === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA] px-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <RefreshCw className="h-4 w-4 animate-spin text-[#4F46E5]" />
          Checking admin session...
        </div>
      </div>
    );
  }

  if (authState === 'locked' || authState === 'unconfigured') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAFAFA] px-4 py-12">
        <div className="editorial-card w-full max-w-md rounded-2xl p-6 shadow-xs sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#111827]">Messages Portal</h1>
              <p className="text-xs text-gray-500">{ownerName} · Private Admin Access</p>
            </div>
          </div>

          {authState === 'unconfigured' ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
              <p className="font-semibold">Admin password not configured yet</p>
              <p className="mt-1">
                Add <code className="font-mono font-semibold">ADMIN_PASSWORD</code> to{' '}
                <code className="font-mono">server/.env</code> (local) or Vercel Project Settings →
                Environment Variables (production), then restart/redeploy.
              </p>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-xs font-medium text-gray-700"
                >
                  Admin Password
                </label>
                <div className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 focus-within:border-[#4F46E5]">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full bg-transparent text-sm text-[#111827] placeholder-gray-400 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="text-gray-400 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loginLoading || !password.trim()}
                className="w-full rounded-lg bg-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4338CA] disabled:opacity-50"
              >
                {loginLoading ? 'Signing in...' : 'Sign In to Portal'}
              </button>
            </form>
          )}

          <div className="mt-6 border-t border-[#E5E7EB] pt-4 text-center">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 transition hover:text-[#111827]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </a>
          </div>
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Visitors', value: stats.totalVisits ?? 0, icon: Eye, accent: 'text-[#4F46E5]' },
    { label: 'Total Messages', value: stats.total, icon: Inbox, accent: 'text-[#111827]' },
    { label: 'New / Unread', value: stats.newCount, icon: Mail, accent: 'text-[#4F46E5]' },
    { label: 'Replied', value: stats.repliedCount, icon: CheckCheck, accent: 'text-emerald-600' },
    { label: 'Last 7 Days', value: stats.last7Days, icon: Clock, accent: 'text-gray-700' },
  ];

  const filterTabs = [
    { id: 'all', label: `All (${stats.total})` },
    { id: 'new', label: `New (${stats.newCount})` },
    { id: 'read', label: `Read (${stats.readCount})` },
    { id: 'replied', label: `Replied (${stats.repliedCount})` },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827]">
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
              <Inbox className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-[#111827] sm:text-base">
                Contact Messages Portal
              </h1>
              <p className="text-[11px] text-gray-500">Private inbox for Get in Touch inquiries</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              className="hidden items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Portfolio
            </a>
            <button
              type="button"
              onClick={fetchMessages}
              disabled={loadingList}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingList ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="editorial-card rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-gray-500">
                    {card.label}
                  </p>
                  <Icon className="h-4 w-4 text-gray-400" />
                </div>
                <p className={`mt-2 text-2xl font-bold tracking-tight ${card.accent}`}>
                  {card.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-[#4F46E5] text-white'
                      : 'border border-[#E5E7EB] bg-white text-gray-600 hover:border-gray-300 hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex w-full items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 focus-within:border-[#4F46E5] sm:w-72">
            <Search className="h-4 w-4 shrink-0 text-gray-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, email, subject..."
              className="w-full bg-transparent text-xs text-[#111827] placeholder-gray-400 outline-none sm:text-sm"
            />
          </div>
        </div>

        {listError && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            {listError}
          </div>
        )}

        {/* Inbox Layout */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Left Message List */}
          <div className="editorial-card overflow-hidden rounded-2xl lg:col-span-5">
            {loadingList && messages.length === 0 ? (
              <div className="p-8 text-center text-xs text-gray-500">Loading messages...</div>
            ) : messages.length === 0 ? (
              <div className="p-10 text-center">
                <Inbox className="mx-auto h-8 w-8 text-gray-300" />
                <p className="mt-3 text-sm font-medium text-gray-700">No messages found</p>
                <p className="mt-1 text-xs text-gray-500">
                  Recruiter inquiries submitted through Get in Touch will appear here.
                </p>
              </div>
            ) : (
              <ul className="max-h-[600px] divide-y divide-[#E5E7EB] overflow-y-auto">
                {messages.map((msg) => {
                  const meta = STATUS_META[msg.status] || STATUS_META.new;
                  const active = msg.id === selectedId;
                  return (
                    <li key={msg.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(msg.id);
                          setConfirmDeleteId(null);
                        }}
                        className={`w-full px-4 py-3.5 text-left transition ${
                          active ? 'bg-indigo-50/70' : 'bg-white hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <span className={`h-2 w-2 shrink-0 rounded-full ${meta.dotClass}`} />
                            <span className="truncate text-sm font-semibold text-[#111827]">
                              {msg.name}
                            </span>
                          </div>
                          <span
                            className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs font-medium text-gray-700">
                          {msg.subject}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-gray-500">{msg.message}</p>
                        <p className="mt-1.5 font-mono text-[10px] text-gray-400">
                          {formatTimestamp(msg.createdAt)}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Right Message Detail Pane */}
          <div className="editorial-card rounded-2xl p-5 sm:p-6 lg:col-span-7">
            {!selectedMessage ? (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center">
                <Mail className="h-8 w-8 text-gray-300" />
                <p className="mt-3 text-sm font-medium text-gray-600">
                  Select a message to read details
                </p>
              </div>
            ) : (
              <div className="flex h-full flex-col">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5E7EB] pb-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold text-[#111827]">
                        {selectedMessage.subject}
                      </h2>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                          (STATUS_META[selectedMessage.status] || STATUS_META.new).badgeClass
                        }`}
                      >
                        {(STATUS_META[selectedMessage.status] || STATUS_META.new).label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-gray-800">
                      {selectedMessage.name}{' '}
                      <a
                        href={`mailto:${selectedMessage.email}`}
                        className="font-normal text-[#4F46E5] hover:underline"
                      >
                        &lt;{selectedMessage.email}&gt;
                      </a>
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-gray-400">
                      Received {formatTimestamp(selectedMessage.createdAt)}
                    </p>
                  </div>

                  <a
                    href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                      `Re: ${selectedMessage.subject}`
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#4338CA]"
                  >
                    <Reply className="h-3.5 w-3.5" />
                    Reply via Email
                  </a>
                </div>

                <div className="flex-1 py-5">
                  <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-700">
                    {selectedMessage.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-gray-500">Mark as:</span>
                    {(['new', 'read', 'replied']).map((st) => (
                      <button
                        key={st}
                        type="button"
                        disabled={
                          actionBusyId === selectedMessage.id || selectedMessage.status === st
                        }
                        onClick={() => handleStatusChange(selectedMessage.id, st)}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium transition disabled:opacity-45 ${
                          selectedMessage.status === st
                            ? 'border-[#4F46E5] bg-indigo-50 text-[#4F46E5]'
                            : 'border-[#E5E7EB] bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {STATUS_META[st].label}
                      </button>
                    ))}
                  </div>

                  {confirmDeleteId === selectedMessage.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={actionBusyId === selectedMessage.id}
                        onClick={() => handleDelete(selectedMessage.id)}
                        className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                      >
                        Confirm Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(selectedMessage.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-medium text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
