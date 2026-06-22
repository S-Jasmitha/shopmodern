import { useState, useMemo } from 'react';
import { DollarSign, ShoppingBasket, AlertTriangle, ArrowUpRight, TrendingUp, Calendar, Filter, Star } from 'lucide-react';
import { Product, Order } from '../types';

interface AdminDashboardProps {
  orders: Order[];
  products: Product[];
  setScreen: (screen: 'admin-dashboard' | 'admin-products' | 'home') => void;
}

export default function AdminDashboard({
  orders,
  products,
  setScreen
}: AdminDashboardProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Shipped' | 'Pending' | 'Cancelled'>('All');

  // Multiplier formulas
  const totalRevenue = useMemo(() => {
    return orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((acc, curr) => acc + curr.total, 0);
  }, [orders]);

  const lowStockCount = useMemo(() => {
    return products.filter((p) => p.stock !== undefined && p.stock < 10).length;
  }, [products]);

  const pendingCount = useMemo(() => {
    return orders.filter((o) => o.status === 'Pending').length;
  }, [orders]);

  // Clean subset matching
  const filteredOrders = useMemo(() => {
    if (statusFilter === 'All') return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  // Dynamic values mock for custom SVG chart
  const monthlyData = [
    { month: 'Jan', value: 3400, label: '$3.4k' },
    { month: 'Feb', value: 4500, label: '$4.5k' },
    { month: 'Mar', value: 5900, label: '$5.9k' },
    { month: 'Apr', value: 7200, label: '$7.2k' },
    { month: 'May', value: 8900, label: '$8.9k' },
    { month: 'Jun', value: totalRevenue, label: `$${(totalRevenue / 1000).toFixed(1)}k` }
  ];

  const maxVal = Math.max(...monthlyData.map((d) => d.value)) * 1.15;

  return (
    <div id="admin-dashboard-page" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-neutral-900 text-left">
      {/* Top Console Greetings Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-200 pb-6 mb-8 gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">System Console</span>
          <h1 className="font-display text-2.5xl font-extrabold tracking-tight text-neutral-900 mt-1">Enterprise Analytics</h1>
          <p className="text-xs text-neutral-500 mt-1">Real-time indicators tracking store inventory, retail liquidity, and order schedules.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="admin-to-products"
            onClick={() => setScreen('admin-products')}
            className="rounded-xl border border-neutral-250 bg-white hover:bg-neutral-50 px-4 py-2 text-xs font-semibold text-neutral-800 transition-colors cursor-pointer"
          >
            Manage Product Inventory
          </button>
          <button
            id="admin-exit-front"
            onClick={() => setScreen('home')}
            className="rounded-xl bg-neutral-900 hover:opacity-95 px-4 py-2 text-xs font-semibold text-white transition-opacity cursor-pointer"
          >
            Exit Console
          </button>
        </div>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        {/* Rev Metric */}
        <div className="rounded-2xl border border-neutral-150 bg-white p-5 shadow-xs flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-50 text-neutral-800 border border-neutral-100">
            <DollarSign className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Total Liquid Core</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="font-mono text-xl sm:text-2xl font-bold font-display text-neutral-900">${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                <TrendingUp className="h-3 w-3" />
                +14.2%
              </span>
            </div>
          </div>
        </div>

        {/* Sales Qty */}
        <div className="rounded-2xl border border-neutral-150 bg-white p-5 shadow-xs flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-50 text-neutral-800 border border-neutral-100">
            <ShoppingBasket className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Orders Routed</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="font-mono text-xl sm:text-2xl font-bold font-display text-neutral-900">{orders.length} Units</span>
              <span className="text-[10px] text-neutral-500 font-light">Compliant state</span>
            </div>
          </div>
        </div>

        {/* High Risk Alarm stock */}
        <div className="rounded-2xl border border-neutral-150 bg-white p-5 shadow-xs flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${lowStockCount > 0 ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-neutral-50 text-neutral-800 border-neutral-100'}`}>
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Low Stock Flags</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="font-mono text-xl sm:text-2xl font-bold font-display text-neutral-900">{lowStockCount} Items</span>
              <span className="text-[10px] text-neutral-500 font-light">Refill suggested</span>
            </div>
          </div>
        </div>

        {/* Processing State */}
        <div className="rounded-2xl border border-neutral-150 bg-white p-5 shadow-xs flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${pendingCount > 0 ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-neutral-50 text-neutral-800 border-neutral-100'}`}>
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Pending Approvals</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="font-mono text-xl sm:text-2xl font-bold font-display text-neutral-900">{pendingCount} Queue</span>
              <span className="text-[10px] text-neutral-500 font-light">Awaiting credit clear</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* CHART CONTAINER - 7 cols */}
        <div className="lg:col-span-8 bg-white border border-neutral-150 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold font-display">Capital Growth Schedule</h3>
              <p className="text-[11px] text-neutral-400 font-light mt-0.5">Aggregate regional transactions grouped per billing cycle.</p>
            </div>
            <span className="text-xs bg-neutral-100 text-neutral-700 px-2.5 py-1 rounded font-mono font-medium">Monthly Segment: H1 2026</span>
          </div>

          {/* Core Custom SVG Chart */}
          <div className="relative h-64 w-full flex items-end justify-between border-b border-neutral-200 pb-1 pt-10 px-4">
            {/* Grid background guides */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none text-neutral-200">
              <div className="border-t border-neutral-100 border-dashed w-full" />
              <div className="border-t border-neutral-100 border-dashed w-full" />
              <div className="border-t border-neutral-100 border-dashed w-full" />
              <div className="border-t border-neutral-200 w-full" />
            </div>

            {monthlyData.map((data, idx) => {
              const rectHeight = (data.value / maxVal) * 100;
              return (
                <div key={idx} className="relative flex-1 flex flex-col items-center group z-10 mx-2 sm:mx-4">
                  {/* Floating Tooltip Indicator */}
                  <span className="absolute -top-7 opacity-0 group-hover:opacity-100 bg-neutral-900 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md transition-opacity duration-200">
                    {data.label}
                  </span>
                  {/* Performance Bar */}
                  <div
                    style={{ height: `${rectHeight}%` }}
                    className="w-full bg-neutral-800 group-hover:bg-neutral-950 rounded-t-md transition-all duration-300 relative cursor-pointer shadow-sm shadow-black/5"
                  />
                  <span className="mt-2 text-[10px] font-mono text-neutral-500 uppercase">{data.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* LATEST REGIONAL ACTIVITIES - 4 cols */}
        <div className="lg:col-span-4 bg-white border border-neutral-150 rounded-2xl p-6 shadow-xs">
          <h3 className="text-sm font-bold font-display mb-4">Capital Channels Progress</h3>
          <p className="text-[11px] text-neutral-400 mb-6 font-light">High performance setup items ordered with live system dispatch alerts.</p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs text-neutral-600">DHL Shipping Logistics: Enabled</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs text-neutral-600">Dynamic Index Sync: Synced with memory</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              <span className="text-xs text-neutral-600">Low stock check: {lowStockCount} warning modules flagged</span>
            </div>
          </div>
        </div>
      </div>

      {/* DETAILED LEDGER OF RECENT ORDERS */}
      <div className="bg-white border border-neutral-150 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-6 border-b border-neutral-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold font-display">Routed Client Orders Log</h3>
            <p className="text-[11px] text-neutral-400 mt-0.5 font-light">Ledger of processed financial streams.</p>
          </div>

          {/* Filtering status bars */}
          <div className="flex items-center gap-1.5 bg-neutral-50 p-0.5 rounded-lg border border-neutral-200 font-semibold max-w-lg">
            {(['All', 'Shipped', 'Pending', 'Cancelled'] as const).map((filter) => (
              <button
                key={filter}
                id={`status-filter-${filter.toLowerCase()}`}
                onClick={() => setStatusFilter(filter)}
                className={`px-3 py-1 rounded text-[10px] cursor-pointer transition-all ${
                  statusFilter === filter
                    ? 'bg-neutral-900 text-white font-bold'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Table List of orders */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50/50 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                <th className="py-3 px-6">Order ID</th>
                <th className="py-3 px-6">Customer Name</th>
                <th className="py-3 px-6">Timestamp</th>
                <th className="py-3 px-6">Status Indicator</th>
                <th className="py-3 px-6 text-right">Aggregate Capital</th>
                <th className="py-3 px-6">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs text-neutral-700 divide-y divide-neutral-100">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-neutral-400">
                    No matching orders in memory.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-neutral-50/50 group transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-neutral-900">{ord.id}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 text-[10px] font-bold text-neutral-600 border border-neutral-200">
                          {ord.customerInitials}
                        </span>
                        <span className="font-semibold text-neutral-900">{ord.customerName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-mono text-neutral-550">{ord.date}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                        ord.status === 'Shipped'
                          ? 'bg-emerald-50 text-emerald-800'
                          : ord.status === 'Pending'
                          ? 'bg-amber-50 text-amber-805'
                          : 'bg-red-50 text-red-800'
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          ord.status === 'Shipped' ? 'bg-emerald-550' : ord.status === 'Pending' ? 'bg-amber-500' : 'bg-red-500'
                        }`} />
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right font-mono font-bold text-neutral-900">${ord.total.toFixed(2)}</td>
                    <td className="py-4 px-6">
                      <button
                        id={`open-order-details-${ord.id}`}
                        onClick={() => setSelectedOrder(ord)}
                        className="text-[11px] font-bold text-neutral-900 hover:text-neutral-500 flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>Inspect</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* INSPECT DETAIL OVERLAY SYSTEM MODAL */}
      {selectedOrder && (
        <div id="inspector-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-neutral-150 animate-in fade-in zoom-in-95 duration-100 text-neutral-900">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-4">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">Inspect Receipt Ledger</span>
                <h3 className="text-sm font-bold font-display mt-0.5">Order Detail for {selectedOrder.id}</h3>
              </div>
              <button
                id="close-inspector-btn"
                onClick={() => setSelectedOrder(null)}
                className="text-xs bg-neutral-100 hover:bg-neutral-200 text-neutral-500 px-2.5 py-1 rounded-md font-bold"
              >
                CLOSE
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between border-b border-neutral-50 pb-2">
                <span className="text-neutral-400">Purchasing Agent</span>
                <span className="font-semibold text-neutral-900">{selectedOrder.customerName}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-50 pb-2">
                <span className="text-neutral-400">Date Log Timestamp</span>
                <span className="font-mono">{selectedOrder.date}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-50 pb-2">
                <span className="text-neutral-400">Logistics dispatch Status</span>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                  selectedOrder.status === 'Shipped'
                    ? 'bg-emerald-50 text-emerald-800'
                    : selectedOrder.status === 'Pending'
                    ? 'bg-amber-50 text-amber-805'
                    : 'bg-red-50 text-red-800'
                }`}>
                  {selectedOrder.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Net Charged Sales Capital</span>
                <span className="font-mono font-bold text-neutral-950">${selectedOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-neutral-50 p-3.5 rounded-xl border border-neutral-100 mt-5">
              <h4 className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-2">Simulated Order Items</h4>
              <p className="text-[11px] font-mono leading-relaxed text-neutral-500">
                1x Zenith Wireless ANC Headphones ($349.00)<br />
                1x Setup recommended items packaging
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
