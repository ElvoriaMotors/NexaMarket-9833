import Navbar from "../components/Navbar";
import { Link } from "wouter";
import {
  BarChart3, Wallet, ShoppingBag, Star, TrendingUp, Bell, Settings,
  ArrowUpRight, ArrowDownRight, Package, Clock, CheckCircle2, MessageSquare,
  Zap, Award, Users, Plus, ChevronRight
} from "lucide-react";

const ORDERS = [
  { id: "#NX8821", service: "Instagram 5K Followers", buyer: "john_d92", amount: 29.99, status: "delivered", date: "Today" },
  { id: "#NX8820", service: "YouTube Views 10K", buyer: "sarah_m", amount: 12.99, status: "in_progress", date: "Today" },
  { id: "#NX8819", service: "SEO Blog Article", buyer: "mike_t", amount: 14.99, status: "pending", date: "Yesterday" },
  { id: "#NX8818", service: "AI Chatbot Setup", buyer: "elena_r", amount: 49.99, status: "delivered", date: "2 days ago" },
];

const STATUS_CONFIG = {
  delivered: { label: "Delivered", color: "#b4ff00", bg: "rgba(180,255,0,0.1)" },
  in_progress: { label: "In Progress", color: "#00e5ff", bg: "rgba(0,229,255,0.1)" },
  pending: { label: "Pending", color: "#ffd700", bg: "rgba(255,215,0,0.1)" },
  cancelled: { label: "Cancelled", color: "#ff4d6d", bg: "rgba(255,77,109,0.1)" },
};

const STATS = [
  { label: "Total Earned", value: "$2,847", change: "+12.4%", up: true, icon: Wallet },
  { label: "Active Orders", value: "14", change: "+3", up: true, icon: ShoppingBag },
  { label: "Avg Rating", value: "4.96", change: "+0.02", up: true, icon: Star },
  { label: "Total Clients", value: "284", change: "+28", up: true, icon: Users },
];

const BADGES = [
  { label: "Top Seller", icon: "🏆", color: "#ffd700" },
  { label: "Fast Delivery", icon: "⚡", color: "#b4ff00" },
  { label: "5-Star Pro", icon: "⭐", color: "#00e5ff" },
  { label: "Level 5", icon: "🎯", color: "#9d4edd" },
];

export default function DashboardPage() {
  return (
    <div style={{ background: '#07080d', minHeight: '100vh' }}>
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-sm mb-1" style={{ color: '#8892a4' }}>Welcome back,</p>
              <h1 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Syne' }}>GrowthKing 👋</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2.5 rounded-xl transition-all hover:bg-white/5" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <Bell size={18} style={{ color: '#8892a4' }} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: '#b4ff00' }} />
              </button>
              <Link href="/register"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all glow-lime hover:brightness-110"
                style={{ background: '#b4ff00', color: '#07080d' }}>
                <Plus size={16} />
                New Service
              </Link>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {STATS.map(({ label, value, change, up, icon: Icon }) => (
              <div key={label} className="p-5 rounded-2xl" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'rgba(180,255,0,0.1)' }}>
                    <Icon size={16} style={{ color: '#b4ff00' }} />
                  </div>
                  <span className={`flex items-center gap-0.5 text-xs font-medium`}
                    style={{ color: up ? '#b4ff00' : '#ff4d6d' }}>
                    {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {change}
                  </span>
                </div>
                <div className="text-2xl font-bold text-white mb-0.5" style={{ fontFamily: 'JetBrains Mono' }}>{value}</div>
                <div className="text-xs" style={{ color: '#8892a4' }}>{label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Orders + Chart */}
            <div className="lg:col-span-2 space-y-6">
              {/* Earnings chart placeholder */}
              <div className="p-6 rounded-2xl" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-white" style={{ fontFamily: 'Syne' }}>Revenue Overview</h3>
                  <div className="flex gap-2">
                    {['7D', '30D', '90D'].map((t, i) => (
                      <button key={t} className="px-3 py-1 rounded-lg text-xs font-medium"
                        style={{ background: i === 1 ? '#b4ff00' : 'rgba(255,255,255,0.05)', color: i === 1 ? '#07080d' : '#8892a4' }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Bar chart visualization */}
                <div className="flex items-end gap-2 h-32">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100, 80, 88].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-sm transition-all"
                      style={{
                        height: `${h}%`,
                        background: i === 13 ? '#b4ff00' : `rgba(180,255,0,${0.2 + (i / 13) * 0.3})`,
                      }} />
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-xs" style={{ color: '#8892a4' }}>
                  <span>Mar 1</span><span>Mar 7</span><span>Mar 14</span><span>Mar 21</span><span>Today</span>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="p-6 rounded-2xl" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-white" style={{ fontFamily: 'Syne' }}>Recent Orders</h3>
                  <button className="text-xs flex items-center gap-1 transition-colors hover:text-[#b4ff00]" style={{ color: '#8892a4' }}>
                    View All <ChevronRight size={12} />
                  </button>
                </div>
                <div className="space-y-3">
                  {ORDERS.map(order => {
                    const st = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG];
                    return (
                      <div key={order.id} className="flex items-center gap-4 p-3 rounded-xl"
                        style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: st.bg }}>
                          <Package size={14} style={{ color: st.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-white truncate">{order.service}</div>
                          <div className="text-xs" style={{ color: '#8892a4' }}>{order.id} · {order.buyer} · {order.date}</div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-sm font-bold" style={{ fontFamily: 'JetBrains Mono', color: '#b4ff00' }}>${order.amount}</div>
                          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: st.bg, color: st.color }}>
                            {st.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Wallet */}
              <div className="p-6 rounded-2xl overflow-hidden relative"
                style={{ background: 'linear-gradient(135deg, rgba(180,255,0,0.12), rgba(0,229,255,0.06))', border: '1px solid rgba(180,255,0,0.2)' }}>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-white">Wallet Balance</span>
                    <Wallet size={18} style={{ color: '#b4ff00' }} />
                  </div>
                  <div className="text-3xl font-black mb-1" style={{ fontFamily: 'JetBrains Mono', color: '#b4ff00' }}>
                    $2,847.50
                  </div>
                  <p className="text-xs mb-5" style={{ color: '#8892a4' }}>Available for withdrawal</p>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all hover:brightness-110" style={{ background: '#b4ff00', color: '#07080d' }}>
                      Withdraw
                    </button>
                    <button className="flex-1 py-2 rounded-lg text-xs font-medium" style={{ border: '1px solid rgba(180,255,0,0.3)', color: '#b4ff00' }}>
                      Deposit
                    </button>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="p-5 rounded-2xl" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h3 className="font-bold text-sm text-white mb-4" style={{ fontFamily: 'Syne' }}>Your Badges</h3>
                <div className="grid grid-cols-2 gap-2">
                  {BADGES.map(b => (
                    <div key={b.label} className="flex items-center gap-2 p-2.5 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <span className="text-lg">{b.icon}</span>
                      <span className="text-xs font-medium" style={{ color: b.color }}>{b.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick actions */}
              <div className="p-5 rounded-2xl" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h3 className="font-bold text-sm text-white mb-4" style={{ fontFamily: 'Syne' }}>Quick Actions</h3>
                <div className="space-y-2">
                  {[
                    { icon: MessageSquare, label: 'Messages', badge: '3' },
                    { icon: Star, label: 'Reviews', badge: '12' },
                    { icon: Settings, label: 'Settings', badge: null },
                  ].map(({ icon: Icon, label, badge }) => (
                    <button key={label} className="w-full flex items-center justify-between p-3 rounded-xl transition-all hover:bg-white/5"
                      style={{ border: '1px solid rgba(255,255,255,0.04)' }}>
                      <div className="flex items-center gap-3">
                        <Icon size={14} style={{ color: '#8892a4' }} />
                        <span className="text-sm text-white">{label}</span>
                      </div>
                      {badge && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(180,255,0,0.15)', color: '#b4ff00' }}>
                          {badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
