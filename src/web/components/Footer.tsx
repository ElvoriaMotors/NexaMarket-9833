import { Link } from "wouter";
import { Zap, Twitter, Github, MessageCircle, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{background: '#07080d', borderTop: '1px solid rgba(255,255,255,0.06)'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background: '#b4ff00'}}>
                <Zap size={18} className="text-black fill-black" />
              </div>
              <span className="font-bold text-xl" style={{fontFamily: 'Syne', color: '#f0f0f0'}}>
                Nexa<span style={{color: '#b4ff00'}}>Market</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6" style={{color: '#8892a4', maxWidth: 300}}>
              The premier marketplace for digital services. Grow your social presence, automate workflows, and scale with AI-powered tools.
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Github, MessageCircle, Send].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:text-[#b4ff00]"
                  style={{background: 'rgba(255,255,255,0.06)', color: '#8892a4', border: '1px solid rgba(255,255,255,0.08)'}}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-white" style={{fontFamily: 'Syne'}}>Platform</h4>
            <ul className="flex flex-col gap-2">
              {['Browse Services', 'Become a Seller', 'Pricing Plans', 'Affiliate Program', 'API Access'].map(l => (
                <li key={l}>
                  <a href="#" className="text-sm transition-colors hover:text-[#b4ff00]" style={{color: '#8892a4'}}>{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-white" style={{fontFamily: 'Syne'}}>Company</h4>
            <ul className="flex flex-col gap-2">
              {['About Us', 'Blog', 'Careers', 'Press Kit', 'Privacy Policy', 'Terms of Service'].map(l => (
                <li key={l}>
                  <a href="#" className="text-sm transition-colors hover:text-[#b4ff00]" style={{color: '#8892a4'}}>{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{borderTop: '1px solid rgba(255,255,255,0.06)'}}>
          <p className="text-xs" style={{color: '#8892a4'}}>
            © 2025 NexaMarket. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs" style={{color: '#8892a4'}}>
            <span>Available in</span>
            <span className="ml-1 px-2 py-0.5 rounded text-xs font-mono" style={{background: 'rgba(180,255,0,0.1)', color: '#b4ff00'}}>EN</span>
            <span className="px-2 py-0.5 rounded text-xs font-mono" style={{background: 'rgba(0,229,255,0.1)', color: '#00e5ff'}}>AR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
