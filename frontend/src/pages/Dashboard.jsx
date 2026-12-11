import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertCircle, TrendingUp, Package, ShieldCheck, ArrowUpRight, IndianRupee, Sparkles } from 'lucide-react';
import { Card, Loading, Badge } from '../components/UI';
import { Navbar, Sidebar } from '../components/Layout';
import { productAPI, transactionAPI, aiAPI } from '../services/api';

const KPICard = ({ icon: Icon, title, value, trend }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="rounded-2xl border border-[#E6E3DB] bg-[#FBFAF7] p-5 shadow-[0_8px_24px_rgba(37,40,36,0.045)]"
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFEEE8] text-[#8D7446]">
          <Icon size={24} />
        </div>
        {trend && (
          <div className="flex items-center gap-1 rounded-full bg-[#E8EEE6] px-2.5 py-1 text-xs font-medium text-[#52664F]">
            <TrendingUp size={14} />
            <span>{trend}</span>
          </div>
        )}
      </div>
      <p className="text-sm text-[#73786F]">{title}</p>
      <p className="mt-1 font-headline text-3xl font-semibold tracking-tight text-[#252824]">{value}</p>
    </motion.div>
  );
};

export const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [healthScore, setHealthScore] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, transRes, healthRes] = await Promise.all([
          productAPI.getInventorySummary(),
          transactionAPI.getRecentTransactions(5),
          aiAPI.getHealthScore()
        ]);

        setSummary(summaryRes.data.summary);
        setTransactions(transRes.data.transactions);
        setHealthScore(healthRes.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Loading />;

  const chartData = [
    { name: 'Mon', value: 2400 },
    { name: 'Tue', value: 1398 },
    { name: 'Wed', value: 9800 },
    { name: 'Thu', value: 3908 },
    { name: 'Fri', value: 4800 },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F4EF] text-[#252824]">
      <Navbar />
      <Sidebar activeNav="/dashboard" />
      
      <main className="flex-1 p-4 md:ml-72 md:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          {/* Header */}
          <div className="mb-8 rounded-3xl border border-[#E6E3DB] bg-[#FBFAF7] p-5 shadow-[0_8px_24px_rgba(37,40,36,0.04)] sm:p-7">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8D7446]">
                  <Sparkles size={16} />
                  Inventory Intelligence
                </div>
                <h1 className="mb-2 font-headline text-2xl font-semibold tracking-tight text-[#252824] sm:text-3xl lg:text-4xl">Dashboard</h1>
                <p className="text-sm text-[#686D64] sm:text-base">A clear view of stock health, value, and movement.</p>
              </div>
              <div className="rounded-xl border border-[#E1D9C6] bg-[#F3EFE5] px-4 py-3 text-[#806A3F]">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <ShieldCheck size={16} className="text-[#8D7446]" />
                  System health: {healthScore?.status || 'stable'}
                </div>
              </div>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <KPICard
              icon={Package}
              title="Total Products"
              value={summary?.totalProducts || 0}
            />
            <KPICard
              icon={IndianRupee }
              title="Inventory Value"
              value={`₹${(summary?.totalInventoryValue || 0).toFixed(0)}`}
            />
            <KPICard
              icon={AlertCircle}
              title="Low Stock Items"
              value={summary?.lowStockCount || 0}
            />
            <KPICard
              icon={TrendingUp}
              title="Health Score"
              value={healthScore?.healthScore || 0}
              trend="Good"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <Card className="lg:col-span-2 border-0 shadow-md">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-headline text-lg font-semibold text-[#30352F]">Inventory Trend</h2>
                  <p className="text-sm text-[#73786F]">Projected movement across the week</p>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold text-[#52664F]">
                  <ArrowUpRight size={16} />
                  +12.4%
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid stroke="#E8E4DA" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#73786F', fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: '#73786F', fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: 12, borderColor: '#E6E3DB', backgroundColor: '#FBFAF7' }} />
                  <Line type="monotone" dataKey="value" stroke="#A88B52" strokeWidth={2.5} dot={{ r: 3, fill: '#A88B52' }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card className="border-0 shadow-md">
              <h2 className="mb-4 font-headline text-lg font-semibold text-[#30352F]">Health Status</h2>
              <div className="flex flex-col items-center">
                <div className="relative w-32 h-32 mb-4">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="60" fill="none" stroke="#E6E3DB" strokeWidth="10" />
                    <circle
                      cx="64"
                      cy="64"
                      r="60"
                      fill="none"
                      stroke={healthScore?.healthScore >= 80 ? '#71816F' : '#B79A62'}
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${(healthScore?.healthScore || 0) * 3.77} 377`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="font-headline text-3xl font-semibold text-[#252824]">{healthScore?.healthScore}</p>
                      <p className="text-xs text-[#73786F]">Score</p>
                    </div>
                  </div>
                </div>
                <Badge variant={healthScore?.healthScore >= 80 ? 'success' : 'warning'}>
                  {healthScore?.status}
                </Badge>
                <p className="mt-3 text-center text-sm text-[#73786F]">
                  Stock balance is {healthScore?.healthScore >= 80 ? 'healthy' : 'needs attention'}.
                </p>
              </div>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card className="border-0 shadow-md">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-headline text-lg font-semibold text-[#30352F]">Recent Transactions</h2>
                <p className="text-sm text-[#73786F]">Latest stock movement activity</p>
              </div>
              <div className="rounded-full bg-[#EFEEE8] px-3 py-1 text-xs font-medium text-[#62675F]">
                Recent activity
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#EFEEE8]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#62675F]">Product</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#62675F]">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#62675F]">Quantity</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#62675F]">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE7DF]">
                  {transactions.map((tx) => (
                    <tr key={tx._id} className="transition-colors hover:bg-[#F6F4EF]">
                      <td className="px-4 py-3 text-sm font-medium text-[#30352F]">{tx.productId?.name}</td>
                      <td className="px-4 py-3">
                        <Badge variant={tx.type === 'IN' ? 'success' : 'danger'}>
                          {tx.type}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#30352F]">{tx.quantity}</td>
                      <td className="px-4 py-3 text-sm text-[#73786F]">
                        {new Date(tx.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};
