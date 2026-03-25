import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Zap, Bell, Wallet, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { href: "/services", label: "Services" },
    { href: "/sellers", label: "Sellers" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center glow-lime" style={{background: '#b4ff00'}}>
            <Zap size={18} className="text-black fill-black" />
          </div>
          <span className="font-bold text-xl" style={{fontFamily: 'Syne', color: '#f0f0f0'}}>
            Nexa<span style={{color: '#b4ff00'}}>Market</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href}
              className={`text-sm font-medium transition-colors hover:text-[#b4ff00] ${location === l.href ? 'text-[#b4ff00]' : 'text-[#8892a4]'}`}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login"
            className="text-sm font-medium text-[#8892a4] hover:text-white transition-colors px-4 py-2">
            Sign In
          </Link>
          <Link href="/register"
            className="text-sm font-semibold px-4 py-2 rounded-lg transition-all glow-lime hover:brightness-110"
            style={{background: '#b4ff00', color: '#07080d'}}>
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-[#8892a4]">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass border-t border-white/5 px-4 py-4 flex flex-col gap-3">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-sm font-medium text-[#8892a4] hover:text-[#b4ff00] py-2 transition-colors">
              {l.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
            <Link href="/login" className="text-sm text-center py-2 text-[#8892a4]">Sign In</Link>
            <Link href="/register"
              className="text-sm font-semibold text-center py-2 rounded-lg"
              style={{background: '#b4ff00', color: '#07080d'}}>
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
