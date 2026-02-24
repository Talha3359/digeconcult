'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
}

interface Payment {
    id: string;
    type: string;
    amount: number;
    currency: string;
    status: string;
    email: string;
    description: string;
    date: string;
}

export default function AdminDashboard() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'users' | 'payments'>('users');
    const [users, setUsers] = useState<User[]>([]);
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loadingUsers, setLoadingUsers] = useState(true);
    const [loadingPayments, setLoadingPayments] = useState(false);
    const [error, setError] = useState('');

    const fetchUsers = useCallback(async () => {
        setLoadingUsers(true);
        setError('');
        try {
            const res = await fetch('/api/admin/users');
            if (res.status === 401) {
                router.push('/admin');
                return;
            }
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setUsers(data.users);
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : 'Failed to load users');
        } finally {
            setLoadingUsers(false);
        }
    }, [router]);

    const fetchPayments = useCallback(async () => {
        setLoadingPayments(true);
        setError('');
        try {
            const res = await fetch('/api/admin/payments');
            if (res.status === 401) {
                router.push('/admin');
                return;
            }
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setPayments(data.payments);
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : 'Failed to load payments');
        } finally {
            setLoadingPayments(false);
        }
    }, [router]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    useEffect(() => {
        if (activeTab === 'payments' && payments.length === 0) {
            fetchPayments();
        }
    }, [activeTab, payments.length, fetchPayments]);

    const handleLogout = async () => {
        await fetch('/api/admin/logout', { method: 'POST' });
        router.push('/admin');
    };

    // Compute stats
    const totalRevenue = payments
        .filter((p) => p.status === 'succeeded' || p.status === 'active')
        .reduce((sum, p) => sum + p.amount, 0);

    const activeSubscriptions = payments.filter(
        (p) => p.type === 'subscription' && p.status === 'active'
    ).length;

    const statusBadge = (status: string) => {
        const map: Record<string, string> = {
            succeeded: 'bg-green-500/15 text-green-400 border-green-500/30',
            active: 'bg-green-500/15 text-green-400 border-green-500/30',
            pending: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
            failed: 'bg-red-500/15 text-red-400 border-red-500/30',
            canceled: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
            incomplete: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
        };
        return (
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${map[status] ?? 'bg-gray-500/15 text-gray-400 border-gray-500/30'}`}>
                {status}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white">
            {/* Sidebar */}
            <aside className="fixed left-0 top-0 h-full w-64 bg-gray-900 border-r border-gray-800 flex flex-col z-10">
                {/* Logo */}
                <div className="p-6 border-b border-gray-800">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
                            <Image
                                src="/adminpanel.png"
                                alt="DigeConsult Admin"
                                width={32}
                                height={32}
                                className="rounded-lg object-contain"
                            />
                        </div>
                        <div>
                            <p className="font-bold text-sm text-white">DigeConsult</p>
                            <p className="text-xs text-gray-500">Admin Panel</p>
                        </div>
                    </div>
                </div>

                {/* Nav */}
                <nav className="flex-1 p-4 space-y-1">
                    <button
                        onClick={() => setActiveTab('users')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'users'
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-400 hover:text-white hover:bg-gray-800'
                            }`}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        User Accounts
                    </button>

                    <button
                        onClick={() => setActiveTab('payments')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'payments'
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-400 hover:text-white hover:bg-gray-800'
                            }`}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                        Payment Records
                    </button>
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-gray-800">
                    <div className="mb-3 px-4">
                        <p className="text-xs text-gray-500">Signed in as</p>
                        <p className="text-xs text-gray-300 font-medium truncate">admin@digeconcult.com</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main content */}
            <main className="ml-64 p-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-white">
                        {activeTab === 'users' ? 'User Accounts' : 'Payment Records'}
                    </h1>
                    <p className="text-gray-400 text-sm mt-1">
                        {activeTab === 'users'
                            ? 'All registered users on DigeConsult'
                            : 'Stripe charges and subscription records'}
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Total Users</p>
                        <p className="text-3xl font-bold text-white">{users.length}</p>
                    </div>
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Active Subscriptions</p>
                        <p className="text-3xl font-bold text-green-400">{activeSubscriptions}</p>
                    </div>
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Total Revenue</p>
                        <p className="text-3xl font-bold text-blue-400">${totalRevenue.toFixed(2)}</p>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-400 text-sm">
                        {error}
                    </div>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                        <div className="flex items-center justify-between p-5 border-b border-gray-800">
                            <h2 className="font-semibold text-white">Registered Users</h2>
                            <button
                                onClick={fetchUsers}
                                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                Refresh
                            </button>
                        </div>
                        {loadingUsers ? (
                            <div className="flex items-center justify-center py-20">
                                <svg className="animate-spin w-8 h-8 text-blue-500" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                </svg>
                            </div>
                        ) : users.length === 0 ? (
                            <div className="text-center py-20 text-gray-500">
                                <svg className="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <p>No users registered yet</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-gray-800">
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">ID</th>
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">Name</th>
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">Email</th>
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">Role</th>
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">Joined</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800">
                                        {users.map((user) => (
                                            <tr key={user.id} className="hover:bg-gray-800/50 transition-colors">
                                                <td className="px-5 py-4 text-gray-500">#{user.id}</td>
                                                <td className="px-5 py-4 font-medium text-white">{user.name}</td>
                                                <td className="px-5 py-4 text-gray-300">{user.email}</td>
                                                <td className="px-5 py-4">
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${user.role === 'admin'
                                                        ? 'bg-purple-500/15 text-purple-400 border-purple-500/30'
                                                        : 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                                                        }`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4 text-gray-400">
                                                    {new Date(user.created_at).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric',
                                                    })}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {/* Payments Tab */}
                {activeTab === 'payments' && (
                    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                        <div className="flex items-center justify-between p-5 border-b border-gray-800">
                            <h2 className="font-semibold text-white">Stripe Payment Records</h2>
                            <button
                                onClick={fetchPayments}
                                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                Refresh
                            </button>
                        </div>
                        {loadingPayments ? (
                            <div className="flex items-center justify-center py-20">
                                <svg className="animate-spin w-8 h-8 text-blue-500" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                </svg>
                            </div>
                        ) : payments.length === 0 ? (
                            <div className="text-center py-20 text-gray-500">
                                <svg className="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                </svg>
                                <p>No payment records found</p>
                                <p className="text-xs mt-1">Payments will appear here once users subscribe</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-gray-800">
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">ID</th>
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">Email</th>
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">Description</th>
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">Type</th>
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">Amount</th>
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">Status</th>
                                            <th className="text-left text-xs text-gray-500 uppercase tracking-wider px-5 py-3">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800">
                                        {payments.map((payment) => (
                                            <tr key={payment.id} className="hover:bg-gray-800/50 transition-colors">
                                                <td className="px-5 py-4 text-gray-500 font-mono text-xs">{payment.id.slice(0, 16)}…</td>
                                                <td className="px-5 py-4 text-gray-300">{payment.email}</td>
                                                <td className="px-5 py-4 text-gray-300 max-w-[180px] truncate">{payment.description}</td>
                                                <td className="px-5 py-4">
                                                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border bg-gray-500/15 text-gray-400 border-gray-500/30">
                                                        {payment.type}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4 font-semibold text-white">
                                                    ${payment.amount.toFixed(2)} {payment.currency}
                                                </td>
                                                <td className="px-5 py-4">{statusBadge(payment.status)}</td>
                                                <td className="px-5 py-4 text-gray-400">
                                                    {new Date(payment.date).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric',
                                                    })}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
