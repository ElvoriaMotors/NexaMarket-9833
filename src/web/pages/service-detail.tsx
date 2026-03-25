import { useRoute } from "wouter";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Star, Clock, Shield, Zap, CheckCircle, MessageSquare, ArrowRight, Instagram, Award, Users } from "lucide-react";
import { Link } from "wouter";

const PACKAGES = [
  { name: "Basic", price: 4.99, desc: "500 Real Followers", delivery: "24 hours", features: ["500 followers", "Real & Active", "Gradual delivery", "Email support"] },
  { name: "Standard", price: 12.99, desc: "2,000 Real Followers", delivery: "48 hours", features: ["2,000 followers", "Real & Active", "Gradual delivery", "Priority support", "Retention guarantee"] },
  { name: "Premium", price: 29.99, desc: "5,000 Real Followers", delivery: "72 hours", features: ["5,000 followers", "Real & Active", "Gradual delivery", "24/7 support", "Retention guarantee", "Free refill 30 days"] },
];

const REVIEWS = [
  { name: "Marcus W.", rating: 5, date: "2 days ago", text: "Incredible service! Got 500 real followers in under 20 hours. All still there 2 weeks later.", avatar: "MW" },
  { name: "Layla H.", rating: 5, date: "1 week ago", text: "Ordered the standard package. Delivery was fast, followers are legit. 100% recommend.", avatar: "LH" },
  { name: "Dmitri K.", rating: 4, date: "2 weeks ago", text: "Good quality followers. Took a bit longer than expected but seller communicated well.", avatar: "DK" },
];

export default function ServiceDetailPage() {
  const [, params] = useRoute("/service/:id");
  const selectedPkg = 1;

  return (
    <div style={{ background: '#07080d', minHeight: '100vh' }}>
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Service details */}
            <div className="lg:col-span-2">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs mb-6" style={{ color: '#8892a4' }}>
                <Link href="/services" className="hover:text-[#b4ff00]">Services</Link>
                <span>/</span>
                <span>Social Media</span>
                <span>/</span>
                <span style={{ color: '#f0f0f0' }}>Instagram Followers</span>
              </div>

              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-bold mb-4 text-white" style={{ fontFamily: 'Syne' }}>
                Instagram Followers – Real & Active Accounts
              </h1>

              {/* Seller info + stats */}
              <div className="flex flex-wrap items-center gap-4 mb-6 text-sm" style={{ color: '#8892a4' }}>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'rgba(180,255,0,0.15)', color: '#b4ff00' }}>GK</div>
                  <span className="text-white font-medium">GrowthKing</span>
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs" style={{ background: 'rgba(180,255,0,0.1)', color: '#b4ff00' }}>
                    <Award size={10} /> Level 5
                  </span>
                </div>
                <span className="flex items-center gap-1"><Star size={12} className="fill-yellow-400 text-yellow-400" /> 4.9 (2,341 reviews)</span>
                <span className="flex items-center gap-1"><Users size={12} /> 8,400 orders</span>
                <span className="flex items-center gap-1"><Clock size={12} /> Avg 18hr delivery</span>
              </div>

              {/* Hero image mockup */}
              <div className="rounded-2xl overflow-hidden mb-8 relative"
                style={{ background: 'linear-gradient(135deg, rgba(180,255,0,0.08), rgba(0,229,255,0.06))', border: '1px solid rgba(255,255,255,0.08)', height: 280 }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(180,255,0,0.15)' }}>
                      <Instagram size={36} style={{ color: '#b4ff00' }} />
                    </div>
                    <div className="text-2xl font-black text-white" style={{ fontFamily: 'Syne' }}>Instagram Growth</div>
                    <div className="text-sm mt-1" style={{ color: '#8892a4' }}>Real & Active Followers</div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold" style={{ background: '#b4ff00', color: '#07080d' }}>
                  Bestseller
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-lg font-bold mb-4 text-white" style={{ fontFamily: 'Syne' }}>About This Service</h2>
                <div className="text-sm leading-relaxed space-y-3" style={{ color: '#8892a4' }}>
                  <p>I provide high-quality, real Instagram followers from authentic accounts. No bots, no fake profiles — just genuine growth that helps your account look credible and reach more people organically.</p>
                  <p>My delivery method uses a gradual drip system to make growth look 100% natural, ensuring your account stays safe from Instagram's detection algorithms.</p>
                  <p>All followers are retained long-term, and I offer a 30-day refill guarantee on all standard and premium packages.</p>
                </div>
              </div>

              {/* What's included */}
              <div className="mb-8 p-6 rounded-2xl" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h3 className="font-bold text-base mb-4 text-white" style={{ fontFamily: 'Syne' }}>What You Get</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['100% Real accounts', 'Gradual delivery', 'No password required', 'Safe for your account', '30-day retention', 'Fast start (1-3 hrs)', 'Email updates', 'Refill guarantee'].map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm" style={{ color: '#c0c8d4' }}>
                      <CheckCircle size={14} style={{ color: '#b4ff00' }} />
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div>
                <h2 className="text-lg font-bold mb-6 text-white" style={{ fontFamily: 'Syne' }}>
                  Customer Reviews <span className="text-sm font-normal" style={{ color: '#8892a4' }}>(2,341)</span>
                </h2>
                <div className="space-y-4">
                  {REVIEWS.map(r => (
                    <div key={r.name} className="p-5 rounded-2xl" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'rgba(180,255,0,0.15)', color: '#b4ff00' }}>
                            {r.avatar}
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white">{r.name}</div>
                            <div className="flex gap-0.5 mt-0.5">
                              {[...Array(r.rating)].map((_, i) => <Star key={i} size={10} className="fill-yellow-400 text-yellow-400" />)}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs" style={{ color: '#8892a4' }}>{r.date}</span>
                      </div>
                      <p className="text-sm" style={{ color: '#c0c8d4' }}>{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Order panel */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                {/* Package selector */}
                <div className="p-5 rounded-2xl mb-4" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="grid grid-cols-3 gap-2 mb-5">
                    {PACKAGES.map((pkg, i) => (
                      <button key={pkg.name}
                        className="py-2 rounded-lg text-xs font-semibold text-center transition-all"
                        style={{
                          background: i === selectedPkg ? '#b4ff00' : 'rgba(255,255,255,0.04)',
                          color: i === selectedPkg ? '#07080d' : '#8892a4',
                          border: `1px solid ${i === selectedPkg ? '#b4ff00' : 'rgba(255,255,255,0.06)'}`,
                        }}>
                        {pkg.name}
                      </button>
                    ))}
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white" style={{ fontFamily: 'Syne' }}>{PACKAGES[selectedPkg].desc}</span>
                      <span className="text-2xl font-black" style={{ fontFamily: 'JetBrains Mono', color: '#b4ff00' }}>
                        ${PACKAGES[selectedPkg].price}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs" style={{ color: '#8892a4' }}>
                      <Clock size={11} /> Delivery: {PACKAGES[selectedPkg].delivery}
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {PACKAGES[selectedPkg].features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-xs" style={{ color: '#c0c8d4' }}>
                        <CheckCircle size={12} style={{ color: '#b4ff00' }} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link href="/register"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all glow-lime hover:brightness-110"
                    style={{ background: '#b4ff00', color: '#07080d' }}>
                    Order Now — ${PACKAGES[selectedPkg].price}
                    <ArrowRight size={16} />
                  </Link>

                  <button className="w-full mt-2 py-3 rounded-xl text-sm font-medium transition-all hover:bg-white/5 flex items-center justify-center gap-2"
                    style={{ border: '1px solid rgba(255,255,255,0.1)', color: '#8892a4' }}>
                    <MessageSquare size={14} />
                    Contact Seller
                  </button>
                </div>

                {/* Trust badges */}
                <div className="p-4 rounded-2xl space-y-3" style={{ background: '#0f1118', border: '1px solid rgba(255,255,255,0.06)' }}>
                  {[
                    { icon: Shield, text: 'Secure escrow payment' },
                    { icon: Zap, text: 'Instant order processing' },
                    { icon: CheckCircle, text: 'Money-back guarantee' },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-3 text-xs" style={{ color: '#8892a4' }}>
                      <Icon size={14} style={{ color: '#b4ff00' }} />
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
