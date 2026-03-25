import { Link } from "wouter";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Zap, Star, TrendingUp, Shield, Users, ArrowRight, Play,
  Sparkles, Globe, BarChart3, MessageSquare, Award, ChevronRight,
  Instagram, Youtube, Twitter, Bot, Repeat2, PenTool, CheckCircle
} from "lucide-react";

const SERVICES = [
  { icon: Instagram, label: "Instagram Growth", price: "From $4.99", tag: "Popular", color: "#b4ff00", orders: "2.4k orders" },
  { icon: Youtube, label: "YouTube Views", price: "From $2.99", tag: "Hot", color: "#00e5ff", orders: "1.8k orders" },
  { icon: Twitter, label: "Twitter/X Boost", price: "From $1.99", tag: "Fast", color: "#9d4edd", orders: "3.1k orders" },
  { icon: Bot, label: "AI Automation", price: "From $19.99", tag: "New", color: "#ff6b35", orders: "890 orders" },
  { icon: PenTool, label: "Content Writing", price: "From $9.99", tag: "Top", color: "#b4ff00", orders: "1.2k orders" },
  { icon: BarChart3, label: "SEO Services", price: "From $14.99", tag: "Pro", color: "#00e5ff", orders: "950 orders" },
];

const STATS = [
  { value: "150K+", label: "Active Users" },
  { value: "$2.8M", label: "Total Earned" },
  { value: "98%", label: "Satisfaction" },
  { value: "50+", label: "Countries" },
];

const CATEGORIES = [
  { icon: Instagram, label: "Social Media", count: "1,240 services" },
  { icon: Bot, label: "AI & Automation", count: "380 services" },
  { icon: PenTool, label: "Content Creation", count: "720 services" },
  { icon: BarChart3, label: "SEO & Marketing", count: "510 services" },
  { icon: Globe, label: "Web Development", count: "290 services" },
  { icon: Zap, label: "Digital Products", count: "650 services" },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Browse Services", desc: "Explore thousands of digital services from verified sellers across all categories." },
  { step: "02", title: "Place Your Order", desc: "Select a service, customize your requirements, and pay securely with crypto or card." },
  { step: "03", title: "Track & Receive", desc: "Monitor progress in real-time via your dashboard. Get results delivered fast." },
];

const TESTIMONIALS = [
  { name: "Alex Carter", role: "Digital Marketer", rating: 5, text: "NexaMarket is my go-to for social growth. Doubled my Instagram in 2 weeks — real, engaged followers.", avatar: "AC" },
  { name: "Sara M.", role: "E-commerce Owner", rating: 5, text: "The AI automation service I bought saved me 20 hours per week. Absolutely worth every cent.", avatar: "SM" },
  { name: "Omar K.", role: "Content Creator", rating: 5, text: "Found the best SEO writer here. My blog traffic went from 500 to 8,000 monthly visits.", avatar: "OK" },
];

const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "Free forever",
    color: "#8892a4",
    features: ["5 orders/month", "Basic analytics", "Standard support", "Community access"],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    color: "#b4ff00",
    features: ["Unlimited orders", "Advanced analytics", "Priority support", "Featured profile", "Lower commission (5%)", "AI recommendations"],
    cta: "Go Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "per month",
    color: "#00e5ff",
    features: ["Everything in Pro", "Dedicated account manager", "Custom integrations", "0% commission", "White-label options", "API access"],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function HomePage() {
  return (
    <div style={{ background: '#07080d', minHeight: '100vh' }}>
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden pt-28 pb-20 grid-bg">
        {/* Glow orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(180,255,0,0.12) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        <div className="absolute top-40 right-1/4 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.1) 0%, transparent 70%)', filter: 'blur(40px)' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
              style={{ background: 'rgba(180,255,0,0.1)', border: '1px solid rgba(180,255,0,0.2)', color: '#b4ff00' }}>
              <Sparkles size={14} />
              <span>AI-Powered Digital Services Marketplace</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6 text-glow-lime"
              style={{ fontFamily: 'Syne', color: '#f0f0f0', letterSpacing: '-0.02em' }}>
              Scale Your Digital
              <span className="block" style={{ color: '#b4ff00' }}>Presence Fast</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto" style={{ color: '#8892a4', lineHeight: 1.7 }}>
              Buy and sell premium digital services — social media growth, AI automation, content creation, and more. Join 150,000+ users worldwide.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/services"
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all glow-lime hover:brightness-110"
                style={{ background: '#b4ff00', color: '#07080d' }}>
                Browse Services
                <ArrowRight size={18} />
              </Link>
              <Link href="/register"
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all hover:bg-white/5"
                style={{ border: '1px solid rgba(255,255,255,0.12)', color: '#f0f0f0' }}>
                <Play size={16} />
                Watch Demo
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm" style={{ color: '#8892a4' }}>
              {['Secure Payments', 'Instant Delivery', '24/7 Support', 'Money-Back Guarantee'].map(b => (
                <div key={b} className="flex items-center gap-1.5">
                  <CheckCircle size={14} style={{ color: '#b4ff00' }} />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <div className="overflow-hidden py-4" style={{ background: 'rgba(180,255,0,0.05)', borderTop: '1px solid rgba(180,255,0,0.1)', borderBottom: '1px solid rgba(180,255,0,0.1)' }}>
        <div className="flex gap-8 whitespace-nowrap marquee-track" style={{ width: 'max-content' }}>
          {[...Array(2)].map((_, di) =>
            ['Social Media Growth', 'AI Automation', 'Content Creation', 'SEO Services', 'YouTube Views', 'Instagram Followers', 'TikTok Boost', 'Email Marketing', 'Web Development', 'Copywriting'].map((item, i) => (
              <span key={`${di}-${i}`} className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: '#b4ff00' }}>
                <Zap size={12} />
                {item}
              </span>
            ))
          )}
        </div>
      </div>

      {/* ===== STATS ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center p-6 rounded-2xl gradient-border">
                <div className="text-4xl font-bold mb-1 text-glow-lime" style={{ fontFamily: 'Syne', color: '#b4ff00' }}>
                  {stat.value}
                </div>
                <div className="text-sm" style={{ color: '#8892a4' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-medium mb-2" style={{ color: '#b4ff00' }}>EXPLORE</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Syne', color: '#f0f0f0' }}>
              Every Service You Need
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {CATEGORIES.map(({ icon: Icon, label, count }) => (
              <Link key={label} href="/services"
                className="flex flex-col items-center gap-3 p-5 rounded-2xl transition-all hover:scale-105 cursor-pointer"
                style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}
                onMouseOver={e => (e.currentTarget.style.borderColor = 'rgba(180,255,0,0.3)')}
                onMouseOut={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'rgba(180,255,0,0.1)' }}>
                  <Icon size={20} style={{ color: '#b4ff00' }} />
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-white">{label}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#8892a4' }}>{count}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED SERVICES ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-sm font-medium mb-1" style={{ color: '#b4ff00' }}>SERVICES</p>
              <h2 className="text-3xl font-bold" style={{ fontFamily: 'Syne', color: '#f0f0f0' }}>Trending Right Now</h2>
            </div>
            <Link href="/services" className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-white" style={{ color: '#8892a4' }}>
              View All <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map(({ icon: Icon, label, price, tag, color, orders }) => (
              <Link key={label} href="/services"
                className="group p-6 rounded-2xl transition-all cursor-pointer hover:scale-[1.02]"
                style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}
                onMouseOver={e => (e.currentTarget.style.borderColor = `${color}40`)}
                onMouseOut={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
                    <Icon size={22} style={{ color }} />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: `${color}20`, color }}>
                    {tag}
                  </span>
                </div>
                <h3 className="font-bold text-base mb-1 text-white" style={{ fontFamily: 'Syne' }}>{label}</h3>
                <p className="text-xs mb-4" style={{ color: '#8892a4' }}>{orders}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold" style={{ fontFamily: 'JetBrains Mono', color }}>{price}</span>
                  <span className="flex items-center gap-1 text-xs" style={{ color: '#8892a4' }}>
                    <Star size={11} className="fill-yellow-400 text-yellow-400" />
                    4.9
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-medium mb-2" style={{ color: '#b4ff00' }}>PROCESS</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Syne', color: '#f0f0f0' }}>
              How It Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map(({ step, title, desc }) => (
              <div key={step} className="relative p-8 rounded-2xl"
                style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="text-6xl font-black mb-4 select-none" style={{ fontFamily: 'Syne', color: 'rgba(180,255,0,0.08)', lineHeight: 1 }}>
                  {step}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white" style={{ fontFamily: 'Syne' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#8892a4' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-20" style={{ background: '#0a0b12' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-medium mb-3" style={{ color: '#00e5ff' }}>FEATURES</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: 'Syne', color: '#f0f0f0' }}>
                Built for Scale.<br />Designed for Growth.
              </h2>
              <p className="text-base mb-8 leading-relaxed" style={{ color: '#8892a4' }}>
                Everything you need to buy, sell, and manage digital services in one powerful platform with AI-driven tools.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  { icon: Shield, title: "Secure Escrow", desc: "Funds held safely until order completion", color: '#b4ff00' },
                  { icon: Bot, title: "AI Recommendations", desc: "Smart service matching based on your goals", color: '#00e5ff' },
                  { icon: BarChart3, title: "Real-time Analytics", desc: "Full dashboard with ROI tracking", color: '#9d4edd' },
                  { icon: Repeat2, title: "Auto-Delivery", desc: "Instant digital product delivery via API", color: '#ff6b35' },
                ].map(({ icon: Icon, title, desc, color }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: `${color}15` }}>
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-white mb-0.5">{title}</div>
                      <div className="text-sm" style={{ color: '#8892a4' }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard mockup */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.08)' }}>
                {/* Header bar */}
                <div className="flex items-center gap-2 px-4 py-3" style={{ background: '#161a26', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff4d6d' }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ffd700' }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#b4ff00' }} />
                  <span className="ml-2 text-xs" style={{ color: '#8892a4' }}>NexaMarket Dashboard</span>
                </div>
                <div className="p-5 space-y-4">
                  {/* Wallet */}
                  <div className="p-4 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(180,255,0,0.15), rgba(0,229,255,0.05))', border: '1px solid rgba(180,255,0,0.2)' }}>
                    <div className="text-xs mb-1" style={{ color: '#8892a4' }}>Total Balance</div>
                    <div className="text-2xl font-bold" style={{ fontFamily: 'JetBrains Mono', color: '#b4ff00' }}>$2,847.50</div>
                    <div className="flex gap-3 mt-3">
                      <button className="text-xs px-3 py-1.5 rounded-lg font-medium" style={{ background: '#b4ff00', color: '#07080d' }}>Withdraw</button>
                      <button className="text-xs px-3 py-1.5 rounded-lg font-medium" style={{ border: '1px solid rgba(180,255,0,0.3)', color: '#b4ff00' }}>Deposit</button>
                    </div>
                  </div>
                  {/* Active Orders */}
                  <div>
                    <div className="text-xs font-semibold mb-2 text-white">Active Orders</div>
                    {[
                      { service: 'Instagram Growth 5K', buyer: 'john_d', status: 'In Progress', pct: 65 },
                      { service: 'YouTube Views 10K', buyer: 'sarah_m', status: 'Delivered', pct: 100 },
                    ].map(o => (
                      <div key={o.service} className="mb-3 p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div className="flex justify-between mb-1">
                          <span className="text-xs font-medium text-white">{o.service}</span>
                          <span className="text-xs" style={{ color: o.pct === 100 ? '#b4ff00' : '#8892a4' }}>{o.status}</span>
                        </div>
                        <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                          <div className="h-full rounded-full transition-all" style={{ width: `${o.pct}%`, background: o.pct === 100 ? '#b4ff00' : '#00e5ff' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-3">
                    {[{ l: 'Orders', v: '48' }, { l: 'Reviews', v: '4.9★' }, { l: 'Earned', v: '$1.2K' }].map(s => (
                      <div key={s.l} className="text-center p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                        <div className="text-sm font-bold text-white" style={{ fontFamily: 'JetBrains Mono' }}>{s.v}</div>
                        <div className="text-xs" style={{ color: '#8892a4' }}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -top-3 -right-3 px-3 py-2 rounded-xl text-xs font-semibold glow-lime"
                style={{ background: '#b4ff00', color: '#07080d' }}>
                Live Preview
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-medium mb-2" style={{ color: '#b4ff00' }}>REVIEWS</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Syne', color: '#f0f0f0' }}>
              What Our Users Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="p-6 rounded-2xl" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#c0c8d4' }}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'rgba(180,255,0,0.15)', color: '#b4ff00' }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs" style={{ color: '#8892a4' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section className="py-20" style={{ background: '#0a0b12' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-medium mb-2" style={{ color: '#b4ff00' }}>PRICING</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: 'Syne', color: '#f0f0f0' }}>
              Simple, Transparent Pricing
            </h2>
            <p className="text-base" style={{ color: '#8892a4' }}>Choose the plan that fits your growth goals.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PLANS.map((plan) => (
              <div key={plan.name} className={`relative p-8 rounded-2xl ${plan.popular ? 'scale-105' : ''}`}
                style={{
                  background: plan.popular ? 'rgba(180,255,0,0.06)' : '#0f1118',
                  border: `1px solid ${plan.popular ? 'rgba(180,255,0,0.3)' : 'rgba(255,255,255,0.06)'}`,
                }}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold"
                    style={{ background: '#b4ff00', color: '#07080d' }}>
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2 text-white" style={{ fontFamily: 'Syne' }}>{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black" style={{ fontFamily: 'JetBrains Mono', color: plan.color }}>{plan.price}</span>
                    <span className="text-sm" style={{ color: '#8892a4' }}>/{plan.period}</span>
                  </div>
                </div>
                <ul className="flex flex-col gap-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: '#c0c8d4' }}>
                      <CheckCircle size={14} style={{ color: plan.color, flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/register"
                  className="block text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all hover:brightness-110"
                  style={{
                    background: plan.popular ? '#b4ff00' : 'rgba(255,255,255,0.06)',
                    color: plan.popular ? '#07080d' : '#f0f0f0',
                    border: plan.popular ? 'none' : '1px solid rgba(255,255,255,0.1)',
                  }}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AFFILIATE BANNER ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl p-10 text-center"
            style={{ background: 'linear-gradient(135deg, rgba(180,255,0,0.12) 0%, rgba(0,229,255,0.08) 50%, rgba(157,78,221,0.08) 100%)', border: '1px solid rgba(180,255,0,0.2)' }}>
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-medium"
                style={{ background: 'rgba(180,255,0,0.15)', border: '1px solid rgba(180,255,0,0.3)', color: '#b4ff00' }}>
                <Award size={12} />
                Affiliate Program
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Syne', color: '#f0f0f0' }}>
                Earn 30% Recurring Commission
              </h2>
              <p className="text-base mb-8 max-w-xl mx-auto" style={{ color: '#8892a4' }}>
                Refer users to NexaMarket and earn 30% on every purchase they make — forever.
              </p>
              <Link href="/register"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all glow-lime hover:brightness-110"
                style={{ background: '#b4ff00', color: '#07080d' }}>
                Join Affiliate Program
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 glow-lime"
            style={{ background: 'rgba(180,255,0,0.15)', border: '1px solid rgba(180,255,0,0.3)' }}>
            <Zap size={28} style={{ color: '#b4ff00' }} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: 'Syne', color: '#f0f0f0' }}>
            Ready to Scale?
          </h2>
          <p className="text-lg mb-8" style={{ color: '#8892a4' }}>
            Join 150,000+ users growing their digital presence with NexaMarket.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register"
              className="px-10 py-4 rounded-xl font-semibold text-base transition-all glow-lime hover:brightness-110"
              style={{ background: '#b4ff00', color: '#07080d' }}>
              Start for Free
            </Link>
            <Link href="/services"
              className="px-10 py-4 rounded-xl font-semibold text-base transition-all hover:bg-white/5"
              style={{ border: '1px solid rgba(255,255,255,0.12)', color: '#f0f0f0' }}>
              Browse Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
