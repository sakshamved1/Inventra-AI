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
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Loading />
      </div>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <div className="flex flex-1 items-center justify-center p-6">
          <Card className="max-w-md w-full text-center p-8 border border-gray-200/80 dark:border-gray-700/80">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400">
              <Shield size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Access Restricted</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              You need administrative credentials to view and manage user permissions.
            </p>
            <div className="mt-6">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition"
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
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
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
          <div className="mb-8 rounded-3xl border border-gray-200/80 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-gray-700/80 dark:bg-gray-800/70">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
                  <ShieldCheck size={18} />
                  <span>Access Governance &amp; RBAC</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl lg:text-4xl">
                  Admin Panel
                </h1>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 sm:text-base">
                  Manage team authorization, approve account requests, and configure granular resource permissions.
                </p>
              </div>

              <div className="flex items-center gap-3 self-start lg:self-auto">
                <button
                  type="button"
                  onClick={() => fetchUsers(true)}
                  disabled={refreshing}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                >
                  <RefreshCw size={16} className={refreshing ? 'animate-spin text-blue-600' : ''} />
                  <span>{refreshing ? 'Refreshing...' : 'Sync Directory'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Metrics Ribbon */}
          <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Card 1: Total Users */}
            <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm dark:border-gray-700/80 dark:bg-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Total Accounts
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
                  <Users size={20} />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {stats.total}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">registered</span>
              </div>
            </div>

            {/* Card 2: Pending Approvals */}
            <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm dark:border-gray-700/80 dark:bg-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Pending Review
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400">
                  <Clock size={20} />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight text-amber-600 dark:text-amber-400">
                  {stats.pending}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">requires action</span>
              </div>
            </div>

            {/* Card 3: Approved Users */}
            <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm dark:border-gray-700/80 dark:bg-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Active Access
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                  <CheckCircle2 size={20} />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
                  {stats.approved}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">verified</span>
              </div>
            </div>

            {/* Card 4: Admins */}
            <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm dark:border-gray-700/80 dark:bg-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Superusers
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400">
                  <ShieldCheck size={20} />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight text-purple-600 dark:text-purple-400">
                  {stats.admins}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">administrators</span>
              </div>
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-gray-100 p-1.5 dark:bg-gray-800">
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
                      ? 'bg-white text-blue-600 shadow-sm dark:bg-gray-700 dark:text-white'
                      : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      filterTab === tab.id
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-200'
                        : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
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
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              />
              <input
                type="text"
                placeholder="Search user or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
              />
            </div>
          </div>

          {/* User Directory Table Card */}
          <Card className="overflow-hidden border border-gray-200/80 p-0 shadow-sm dark:border-gray-700/80">
            {filteredUsers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500">
                  <Users size={28} />
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  No accounts found
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                  {searchQuery
                    ? `No matching accounts for "${searchQuery}". Try adjusting your keywords or clearing the search.`
                    : 'There are currently no users in this view category.'}
                </p>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="mt-4 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Clear search query
                  </button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50/80 text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:border-gray-700/80 dark:bg-gray-800/80 dark:text-gray-400">
                      <th className="px-6 py-4">User Details</th>
                      <th className="px-6 py-4">System Role</th>
                      <th className="px-6 py-4">Account Status</th>
                      <th className="px-6 py-4">Resource Permissions</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700/60">
                    {filteredUsers.map((entry) => {
                      const isSelf = entry._id === user?._id;
                      const isAdmin = entry.role === 'admin';

                      return (
                        <tr
                          key={entry._id}
                          className="group transition-colors hover:bg-gray-50/60 dark:hover:bg-gray-800/40"
                        >
                          {/* User Avatar + Name + Email */}
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3.5">
                              <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold text-sm shadow-sm ${
                                  isAdmin
                                    ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white'
                                    : 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white'
                                }`}
                              >
                                {getInitials(entry.name)}
                              </div>
                              <div className="flex flex-col min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                                    {entry.name}
                                  </span>
                                  {isSelf && (
                                    <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-600 dark:bg-blue-900/50 dark:text-blue-300">
                                      You
                                    </span>
                                  )}
                                </div>
                                <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                  {entry.email}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Role */}
                          <td className="px-6 py-4">
                            {isAdmin ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-2.5 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
                                <ShieldCheck size={14} />
                                Administrator
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                                Team Member
                              </span>
                            )}
                          </td>

                          {/* Approval Status */}
                          <td className="px-6 py-4">
                            {entry.isApproved ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Approved
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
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
                                        ? 'bg-blue-600 text-white shadow-sm hover:bg-blue-700'
                                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600'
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
                                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 active:scale-95 transition"
                              >
                                {updatingId === `${entry._id}-approve` ? (
                                  <RefreshCw size={14} className="animate-spin" />
                                ) : (
                                  <CheckCircle2 size={14} />
                                )}
                                <span>Approve</span>
                              </button>
                            ) : (
                              <span className="text-xs font-medium text-gray-400 dark:text-gray-500">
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
