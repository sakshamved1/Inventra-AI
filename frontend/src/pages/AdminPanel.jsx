import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Users,
  Search,
  RefreshCw,
  Eye,
  PlusCircle,
  Pencil,
  Trash2,
  AlertCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Navbar, Sidebar } from '../components/Layout';
import { Card, Button, Loading } from '../components/UI';
import api from '../services/api';
import useAuthStore from '../context/authStore';

const permissionConfig = [
  { key: 'view', label: 'View', icon: Eye },
  { key: 'add', label: 'Add', icon: PlusCircle },
  { key: 'edit', label: 'Edit', icon: Pencil },
  { key: 'delete', label: 'Delete', icon: Trash2 }
];

export const AdminPanel = () => {
  const { user } = useAuthStore();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTab, setFilterTab] = useState('all'); // 'all' | 'pending' | 'approved' | 'admin'
  const [updatingId, setUpdatingId] = useState(null);

  const fetchUsers = async (isManual = false) => {
    if (isManual) setRefreshing(true);
    try {
      const response = await api.get('/auth/users');
      setUsers(response.data.users || []);
    } catch (error) {
      console.error('Failed to fetch users', error);
    } finally {
      setLoading(false);
      if (isManual) setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const togglePermission = async (targetUser, permissionKey) => {
    const nextValue = !targetUser.permissions?.[permissionKey];
    setUpdatingId(`${targetUser._id}-${permissionKey}`);
    try {
      await api.put(`/auth/users/${targetUser._id}/permissions`, {
        ...targetUser.permissions,
        [permissionKey]: nextValue
      });
      // Optimistic state update
      setUsers((prev) =>
        prev.map((u) =>
          u._id === targetUser._id
            ? {
                ...u,
                permissions: {
                  ...u.permissions,
                  [permissionKey]: nextValue
                }
              }
            : u
        )
      );
    } catch (error) {
      console.error('Failed to update permission', error);
      fetchUsers();
    } finally {
      setUpdatingId(null);
    }
  };

  const approveUser = async (targetUser) => {
    setUpdatingId(`${targetUser._id}-approve`);
    try {
      await api.put(`/auth/users/${targetUser._id}/approve`);
      setUsers((prev) =>
        prev.map((u) => (u._id === targetUser._id ? { ...u, isApproved: true } : u))
      );
    } catch (error) {
      console.error('Failed to approve user', error);
      fetchUsers();
    } finally {
      setUpdatingId(null);
    }
  };

  // Metrics Calculation
  const stats = useMemo(() => {
    const total = users.length;
    const pending = users.filter((u) => !u.isApproved).length;
    const approved = users.filter((u) => u.isApproved).length;
    const admins = users.filter((u) => u.role === 'admin').length;
    return { total, pending, approved, admins };
  }, [users]);

  // Filtered and Searched Users
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch =
        u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email?.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (filterTab === 'pending') return !u.isApproved;
      if (filterTab === 'approved') return u.isApproved;
      if (filterTab === 'admin') return u.role === 'admin';
      return true;
    });
  }, [users, searchQuery, filterTab]);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F4EF]">
        <Loading />
      </div>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <div className="flex min-h-screen flex-col bg-[#F6F4EF] text-[#252824]">
        <Navbar />
        <div className="flex flex-1 items-center justify-center p-6">
          <Card className="w-full max-w-md border border-[#E6E3DB] p-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400">
              <Shield size={32} />
            </div>
            <h2 className="font-headline text-2xl font-semibold text-[#252824]">Access restricted</h2>
            <p className="mt-2 text-sm text-[#686D64]">
              You need administrative credentials to view and manage user permissions.
            </p>
            <div className="mt-6">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-[#202622] px-5 py-2.5 text-sm font-semibold text-[#F6F4EF] transition hover:bg-[#343D36]"
              >
                <span>Return to Dashboard</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F4EF] font-body text-[#252824]">
      <Navbar />
      <Sidebar activeNav="/admin" />

      <main className="flex-1 p-4 md:ml-72 md:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mx-auto max-w-7xl"
        >
          {/* Header Banner */}
          <div className="mb-8 rounded-3xl border border-[#E6E3DB] bg-[#FBFAF7] p-5 shadow-[0_8px_24px_rgba(37,40,36,0.04)] sm:p-7">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8D7446]">
                  <ShieldCheck size={18} />
                  <span>Access Governance &amp; RBAC</span>
                </div>
                <h1 className="font-headline text-2xl font-semibold tracking-tight text-[#252824] sm:text-3xl lg:text-4xl">
                  Admin Panel
                </h1>
                <p className="mt-1 text-sm text-[#686D64] sm:text-base">
                  Manage team authorization, approve account requests, and configure granular resource permissions.
                </p>
              </div>

              <div className="flex items-center gap-3 self-start lg:self-auto">
                <button
                  type="button"
                  onClick={() => fetchUsers(true)}
                  disabled={refreshing}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E2DED4] bg-[#FBFAF7] px-4 py-2.5 text-sm font-medium text-[#51574F] transition hover:bg-[#EFEEE8]"
                >
                  <RefreshCw size={16} className={refreshing ? 'animate-spin text-[#8D7446]' : 'text-[#73786F]'} />
                  <span>{refreshing ? 'Refreshing...' : 'Sync Directory'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Metrics Ribbon */}
          <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Card 1: Total Users */}
            <div className="rounded-2xl border border-[#E6E3DB] bg-[#FBFAF7] p-5 shadow-[0_8px_24px_rgba(37,40,36,0.04)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#73786F]">
                  Total Accounts
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFEEE8] text-[#8D7446]">
                  <Users size={20} />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-headline text-3xl font-semibold tracking-tight text-[#252824]">
                  {stats.total}
                </span>
                <span className="text-xs text-[#858A81]">registered</span>
              </div>
            </div>

            {/* Card 2: Pending Approvals */}
            <div className="rounded-2xl border border-[#E6E3DB] bg-[#FBFAF7] p-5 shadow-[0_8px_24px_rgba(37,40,36,0.04)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#73786F]">
                  Pending Review
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFE5] text-[#8D7446]">
                  <Clock size={20} />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-headline text-3xl font-semibold tracking-tight text-[#8D7446]">
                  {stats.pending}
                </span>
                <span className="text-xs text-[#858A81]">requires action</span>
              </div>
            </div>

            {/* Card 3: Approved Users */}
            <div className="rounded-2xl border border-[#E6E3DB] bg-[#FBFAF7] p-5 shadow-[0_8px_24px_rgba(37,40,36,0.04)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#73786F]">
                  Active Access
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8EEE6] text-[#52664F]">
                  <CheckCircle2 size={20} />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-headline text-3xl font-semibold tracking-tight text-[#52664F]">
                  {stats.approved}
                </span>
                <span className="text-xs text-[#858A81]">verified</span>
              </div>
            </div>

            {/* Card 4: Admins */}
            <div className="rounded-2xl border border-[#E6E3DB] bg-[#FBFAF7] p-5 shadow-[0_8px_24px_rgba(37,40,36,0.04)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#73786F]">
                  Superusers
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFE5] text-[#8D7446]">
                  <ShieldCheck size={20} />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-headline text-3xl font-semibold tracking-tight text-[#8D7446]">
                  {stats.admins}
                </span>
                <span className="text-xs text-[#858A81]">administrators</span>
              </div>
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#EFEEE8] p-1.5">
              {[
                { id: 'all', label: 'All Users', count: stats.total },
                { id: 'pending', label: 'Pending', count: stats.pending },
                { id: 'approved', label: 'Approved', count: stats.approved },
                { id: 'admin', label: 'Admins', count: stats.admins }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterTab(tab.id)}
                  className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    filterTab === tab.id
                      ? 'bg-[#FBFAF7] text-[#806A3F] shadow-sm'
                      : 'text-[#73786F] hover:text-[#252824]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      filterTab === tab.id
                        ? 'bg-[#F3EFE5] text-[#806A3F]'
                        : 'bg-[#E8E6DE] text-[#62675F]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#969990]"
              />
              <input
                type="text"
                placeholder="Search user or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-[#D9D6CC] bg-[#FBFAF7] py-2.5 pl-10 pr-4 text-sm text-[#252824] placeholder-[#969990] transition focus:border-[#A88B52] focus:outline-none focus:ring-2 focus:ring-[#A88B52]/20"
              />
            </div>
          </div>

          {/* User Directory Table Card */}
          <Card className="overflow-hidden border border-[#E6E3DB] p-0 shadow-sm">
            {filteredUsers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFEEE8] text-[#8D7446]">
                  <Users size={28} />
                </div>
                <h3 className="text-base font-semibold text-[#30352F]">
                  No accounts found
                </h3>
                <p className="mt-1 max-w-sm text-sm text-[#73786F]">
                  {searchQuery
                    ? `No matching accounts for "${searchQuery}". Try adjusting your keywords or clearing the search.`
                    : 'There are currently no users in this view category.'}
                </p>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="mt-4 text-sm font-semibold text-[#806A3F] underline-offset-4 hover:underline"
                  >
                    Clear search query
                  </button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#E6E3DB] bg-[#EFEEE8] text-[10px] font-semibold uppercase tracking-wider text-[#73786F]">
                      <th className="px-6 py-4">User Details</th>
                      <th className="px-6 py-4">System Role</th>
                      <th className="px-6 py-4">Account Status</th>
                      <th className="px-6 py-4">Resource Permissions</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEECE5]">
                    {filteredUsers.map((entry) => {
                      const isSelf = entry._id === user?._id;
                      const isAdmin = entry.role === 'admin';

                      return (
                        <tr
                          key={entry._id}
                          className="group transition-colors hover:bg-[#F6F4EF]"
                        >
                          {/* User Avatar + Name + Email */}
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3.5">
                              <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold text-sm shadow-sm ${
                                  isAdmin
                                    ? 'bg-[#202622] text-[#D0B477]'
                                    : 'bg-[#EAE7DC] text-[#806A3F]'
                                }`}
                              >
                                {getInitials(entry.name)}
                              </div>
                              <div className="flex flex-col min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="truncate text-sm font-semibold text-[#30352F]">
                                    {entry.name}
                                  </span>
                                  {isSelf && (
                                    <span className="rounded-md bg-[#F3EFE5] px-1.5 py-0.5 text-[10px] font-bold text-[#806A3F]">
                                      You
                                    </span>
                                  )}
                                </div>
                                <span className="truncate text-xs text-[#73786F]">
                                  {entry.email}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Role */}
                          <td className="px-6 py-4">
                            {isAdmin ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EFE5] px-2.5 py-1 text-xs font-semibold text-[#806A3F]">
                                <ShieldCheck size={14} />
                                Administrator
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFEEE8] px-2.5 py-1 text-xs font-medium text-[#62675F]">
                                Team Member
                              </span>
                            )}
                          </td>

                          {/* Approval Status */}
                          <td className="px-6 py-4">
                            {entry.isApproved ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EEE6] px-3 py-1 text-xs font-semibold text-[#52664F]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#71816F]" />
                                Approved
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EFE5] px-3 py-1 text-xs font-semibold text-[#8D7446]">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B79A62]" />
                                Pending Review
                              </span>
                            )}
                          </td>

                          {/* Granular Permissions */}
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {permissionConfig.map(({ key, label, icon: Icon }) => {
                                const isGranted = Boolean(entry.permissions?.[key]);
                                const isUpdating = updatingId === `${entry._id}-${key}`;

                                return (
                                  <button
                                    key={key}
                                    type="button"
                                    onClick={() => togglePermission(entry, key)}
                                    title={`Click to ${isGranted ? 'revoke' : 'grant'} ${label} permission`}
                                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                                      isGranted
                                        ? 'bg-[#202622] text-[#F6F4EF] shadow-sm hover:bg-[#343D36]'
                                        : 'bg-[#EFEEE8] text-[#73786F] hover:bg-[#E5E2D9]'
                                    }`}
                                  >
                                    {isUpdating ? (
                                      <RefreshCw size={12} className="animate-spin" />
                                    ) : (
                                      <Icon size={12} />
                                    )}
                                    <span>{label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </td>

                          {/* Actions */}
                          <td className="px-6 py-4 text-right">
                            {!entry.isApproved ? (
                              <button
                                type="button"
                                onClick={() => approveUser(entry)}
                                disabled={updatingId === `${entry._id}-approve`}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#71816F] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#5F705D] motion-safe:active:scale-95"
                              >
                                {updatingId === `${entry._id}-approve` ? (
                                  <RefreshCw size={14} className="animate-spin" />
                                ) : (
                                  <CheckCircle2 size={14} />
                                )}
                                <span>Approve</span>
                              </button>
                            ) : (
                              <span className="text-xs font-medium text-[#969990]">
                                Fully Active
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </motion.div>
      </main>
    </div>
  );
};
export default AdminPanel;
