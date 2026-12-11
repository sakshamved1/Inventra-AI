import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, TrendingDown, Package } from 'lucide-react';
import { Card, Badge, Loading } from '../components/UI';
import { Navbar, Sidebar } from '../components/Layout';
import { productAPI } from '../services/api';

export const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allRes, lowRes, sumRes] = await Promise.all([
          productAPI.getAllProducts(),
          productAPI.getLowStockProducts(),
          productAPI.getInventorySummary()
        ]);

        setProducts(allRes.data.products);
        setStats({
          total: sumRes.data.summary.totalProducts,
          value: sumRes.data.summary.totalInventoryValue,
          lowStock: lowRes.data.products
        });
      } catch (error) {
        console.error('Failed to fetch inventory:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F4EF] text-[#252824]">
      <Navbar />
      <Sidebar activeNav="/inventory" />
      
      <main className="flex-1 p-4 md:ml-72 md:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          {/* Header */}
          <div className="mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8D7446]">STOCK HEALTH</p>
            <h1 className="font-headline text-2xl font-semibold tracking-tight text-[#252824] sm:text-3xl lg:text-4xl">Inventory status</h1>
            <p className="mt-1 text-sm text-[#686D64] sm:text-base">A complete overview of stock levels and value.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#73786F]">Total products</p>
                  <p className="font-headline text-3xl font-semibold tracking-tight text-[#252824]">{stats?.total}</p>
                </div>
                <Package className="h-10 w-10 text-[#A88B52]" strokeWidth={1.5} />
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#73786F]">Inventory value</p>
                  <p className="font-headline text-3xl font-semibold tracking-tight text-[#252824]">₹{(stats?.value || 0).toFixed(0)}</p>
                </div>
                <TrendingDown className="h-10 w-10 text-[#71816F]" strokeWidth={1.5} />
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#73786F]">Low stock items</p>
                  <p className="font-headline text-3xl font-semibold tracking-tight text-[#252824]">{stats?.lowStock?.length || 0}</p>
                </div>
                <AlertCircle className="h-10 w-10 text-[#A88B52]" strokeWidth={1.5} />
              </div>
            </Card>
          </div>

          {/* Low Stock Products */}
          {stats?.lowStock?.length > 0 && (
            <Card className="mb-8">
              <div className="mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-[#A88B52]" />
                <h2 className="font-headline text-lg font-semibold text-[#30352F]">Low stock items</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stats.lowStock.map(product => (
                  <motion.div
                    key={product._id}
                    whileHover={{ y: -2 }}
                    className="rounded-xl border border-[#E6DCC5] bg-[#F8F5ED] p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-[#30352F]">{product.name}</h3>
                      <Badge variant="warning">{product.sku}</Badge>
                    </div>
                    <p className="mb-2 text-sm text-[#73786F]">{product.category}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-[#858A81]">Current stock</p>
                        <p className="font-semibold text-[#30352F]">{product.quantity}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#858A81]">Minimum</p>
                        <p className="font-semibold text-[#8D7446]">{product.minStock}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          )}

          {/* All Products */}
          <Card>
            <h2 className="mb-4 font-headline text-lg font-semibold text-[#30352F]">All products</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#EFEEE8]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#62675F]">Product</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#62675F]">Category</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#62675F]">Qty</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#62675F]">Min stock</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#62675F]">Value</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#62675F]">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE7DF]">
                  {products.map((product) => (
                    <tr key={product._id} className="transition-colors hover:bg-[#F6F4EF]">
                      <td className="px-4 py-3 text-sm font-medium text-[#30352F]">{product.name}</td>
                      <td className="px-4 py-3 text-sm text-[#73786F]">{product.category}</td>
                      <td className="px-4 py-3 text-sm text-[#30352F]">{product.quantity}</td>
                      <td className="px-4 py-3 text-sm text-[#73786F]">{product.minStock}</td>
                      <td className="px-4 py-3 text-sm text-[#30352F]">
                        ₹{(product.quantity * product.price).toFixed(2)}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={
                          product.quantity === 0 ? 'danger' :
                          product.quantity <= product.minStock ? 'warning' :
                          product.quantity > product.minStock * 2 ? 'success' :
                          'default'
                        }>
                          {product.quantity === 0 ? 'Out' :
                           product.quantity <= product.minStock ? 'Low' :
                           product.quantity > product.minStock * 2 ? 'High' :
                           'Normal'}
                        </Badge>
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
