import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#FFE8DC] mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-brand rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(255,77,0,0.3)]">
                <UtensilsCrossed size={15} className="text-white" />
              </div>
              <span className="text-[18px] font-bold tracking-tight">
                <span className="text-brand">Tast</span>io
              </span>
            </div>
            <p className="text-[13px] text-[#AAA] leading-relaxed max-w-[220px]">
              Discover the best restaurants, chefs, and food experiences near you.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-[11px] font-bold text-[#BBB] uppercase tracking-widest mb-3">Explore</p>
            <div className="flex flex-col gap-2">
              {[
                { href: "/restaurants", label: "Restaurants" },
                { href: "/chefs", label: "Chefs" },
                { href: "/community", label: "Community" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="text-[13px] text-[#888] hover:text-brand transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <p className="text-[11px] font-bold text-[#BBB] uppercase tracking-widest mb-3">Support</p>
            <div className="flex flex-col gap-2">
              {[
                { href: "/cs", label: "Help Center" },
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Service" },
              ].map((l) => (
                <Link key={l.label} href={l.href} className="text-[13px] text-[#888] hover:text-brand transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#F5EDE8] flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-[#CCC]">© 2026 Tastio. All rights reserved.</p>
          <p className="text-[12px] text-[#CCC]">Taste the world, one dish at a time 🍽</p>
        </div>
      </div>
    </footer>
  );
}
