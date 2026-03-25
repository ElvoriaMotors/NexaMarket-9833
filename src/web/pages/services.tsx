import { useState } from "react";
import { Link } from "wouter";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Search, Filter, Star, Clock, Zap, SlidersHorizontal, ChevronDown, Instagram, Youtube, Twitter, Bot, PenTool, BarChart3, Globe, TrendingUp, Shield } from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "social", label: "Social Media", icon: Instagram },
  { id: "ai", label: "AI & Automation", icon: Bot },
  { id: "content", label: "Content Creation", icon: PenTool },
  { id: "seo", label: "SEO", icon: BarChart3 },
  { id: "web", label: "Development", icon: Globe },
];

const SERVICES = [
  { id: 1, title: "Instagram Followers – Real & Active", seller: "GrowthKing", rating: 4.9, reviews: 2341, price: 4.99, delivery: "24hrs", category: "social", tag: "Bestseller", icon: Instagram, color: "#b4ff00" },
  { id: 2, title: "YouTube Views – High Retention", seller: "ViewBooster", rating: 4.8, reviews: 1802, price: 2.99, delivery: "12hrs", category: "social", tag: "Fast Delivery", icon: Youtube, color: "#00e5ff" },
  { id: 3, title: "Twitter/X Followers – Instant", seller: "TweetPro", rating: 4.7, reviews: 987, price: 1.99, delivery: "6hrs", category: "social", tag: "Popular", icon: Twitter, color: "#9d4edd" },
  { id: 4, title: "AI Chatbot Setup – Full Stack", seller: "AIWizard", rating: 5.0, reviews: 456, price: 49.99, delivery: "3 days", category: "ai", tag: "Premium", icon: Bot, color: "#b4ff00" },
  { id: 5, title: "SEO Blog Article – 2000 Words", seller: "ContentPro", rating: 4.9, reviews: 1234, price: 14.99, delivery: "48hrs", category: "content", tag: "Top Rated", icon: PenTool, color: "#00e5ff" },
  { id: 6, title: "Full SEO Audit + Strategy", seller: "SEOMaster", rating: 4.8, reviews: 678, price: 39.99, delivery: "5 days", category: "seo", tag: "Expert", icon: BarChart3, color: "#9d4edd" },
  { id: 7, title: "TikTok 10K Views Package", seller: "TikBoost", rating: 4.9, reviews: 3200, price: 3.99, delivery: "6hrs", category: "social", tag: "Hot", icon: Zap, color: "#ff6b35" },
  { id: 8, title: "n8n Automation Workflow", seller: "AutoGuru", rating: 4.7, reviews: 321, price: 29.99, delivery: "2 days", category: "ai", tag: "New", icon: Bot, color: "#b4ff00" },
  { id: 9, title: "React Landing Page Design", seller: "WebCraft", rating: 4.8, reviews: 543, price: 79.99, delivery: "7 days", category: "web", tag: "Pro", icon: Globe, color: "#00e5ff" },
];

export default function ServicesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sort, setSort] = useState("popular");

  const filtered = SERVICES.filter(s => {
    const matchCat = activeCategory === "all" || s.category === activeCategory;
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.seller.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ background: '#07080d', minHeight: '100vh' }}>
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="mb-10">
            <p className="text-sm font-medium mb-2" style={{ color: '#b4ff00' }}>MARKETPLACE</p>
            <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: 'Syne', color: '#f0f0f0' }}>
              Browse All Services
            </h1>
            <p className="text-base" style={{ color: '#8892a4' }}>3,000+ digital services from verified sellers worldwide</p>
          </div>

          {/* Search + Filter bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#8892a4' }} />
              <input
                type="text"
                placeholder="Search services, sellers..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.08)', color: '#f0f0f0' }}
                onFocus={e => (e.target.style.borderColor = 'rgba(180,255,0,0.4)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
              />
            </div>
            <div className="relative">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="pl-4 pr-10 py-3 rounded-xl text-sm outline-none cursor-pointer appearance-none"
                style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.08)', color: '#f0f0f0' }}>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#8892a4' }} />
            </div>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {CATEGORIES.map(cat => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={{
                  background: activeCategory === cat.id ? '#b4ff00' : 'rgba(255,255,255,0.05)',
                  color: activeCategory === cat.id ? '#07080d' : '#8892a4',
                  border: `1px solid ${activeCategory === cat.id ? '#b4ff00' : 'rgba(255,255,255,0.08)'}`,
                }}>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-sm mb-6" style={{ color: '#8892a4' }}>
            Showing <span className="text-white font-medium">{filtered.length}</span> services
          </p>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(service => (
              <Link key={service.id} href={`/service/${service.id}`}
                className="group p-6 rounded-2xl cursor-pointer transition-all hover:scale-[1.02]"
                style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}
                onMouseOver={e => (e.currentTarget.style.borderColor = `${service.color}40`)}
                onMouseOut={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}>
                {/* Icon + Tag */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${service.color}15` }}>
                    <service.icon size={22} style={{ color: service.color }} />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: `${service.color}20`, color: service.color }}>
                    {service.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-sm mb-2 text-white leading-snug" style={{ fontFamily: 'Syne' }}>
                  {service.title}
                </h3>

                {/* Seller */}
                <p className="text-xs mb-3" style={{ color: '#8892a4' }}>by {service.seller}</p>

                {/* Rating + Delivery */}
                <div className="flex items-center gap-3 mb-4 text-xs" style={{ color: '#8892a4' }}>
                  <span className="flex items-center gap-1">
                    <Star size={11} className="fill-yellow-400 text-yellow-400" />
                    {service.rating} ({service.reviews.toLocaleString()})
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={11} />
                    {service.delivery}
                  </span>
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#8892a4]">Starting at</div>
                    <div className="text-base font-bold" style={{ fontFamily: 'JetBrains Mono', color: service.color }}>
                      ${service.price}
                    </div>
                  </div>
                  <button className="text-xs px-4 py-2 rounded-lg font-medium transition-all group-hover:brightness-110"
                    style={{ background: `${service.color}20`, color: service.color, border: `1px solid ${service.color}30` }}>
                    Order Now
                  </button>
                </div>
              </Link>
            ))}
          </div>

          {/* Load more */}
          <div className="text-center mt-10">
            <button className="px-8 py-3 rounded-xl text-sm font-medium transition-all hover:bg-white/5"
              style={{ border: '1px solid rgba(255,255,255,0.1)', color: '#8892a4' }}>
              Load More Services
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
