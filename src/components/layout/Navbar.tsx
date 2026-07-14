"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { UtensilsCrossed, LogOut, User, Menu, X } from "lucide-react";
import { clsx } from "clsx";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/chefs", label: "Chefs" },
  { href: "/community", label: "Community" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* corrupted */ }
    }
  }, [pathname]);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#FFE8DC]">
      <div className="h-[60px] flex items-center px-4 md:px-8 max-w-7xl mx-auto w-full">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 mr-6">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
            <UtensilsCrossed size={16} className="text-white" />
          </div>
          <span className="text-[18px] font-medium tracking-tight">
            <span className="text-brand">Tast</span>io
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "text-[13px] font-medium px-4 py-1.5 rounded-lg transition-all duration-150",
                  isActive
                    ? "bg-brand text-white shadow-[0_2px_8px_rgba(255,77,0,0.3)]"
                    : "text-[#666] hover:text-brand hover:bg-brand-50"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-3 ml-auto">
          {user ? (
            <>
              <div className="flex items-center gap-2 bg-[#FFF5F0] px-3 py-1.5 rounded-lg">
                <div className="w-6 h-6 bg-brand rounded-full flex items-center justify-center">
                  <User size={12} className="text-white" />
                </div>
                <span className="text-[13px] font-medium text-[#333]">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-[13px] text-[#999] hover:text-red-500 transition-colors"
              >
                <LogOut size={15} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="btn-outline text-[13px] py-2 px-4">Login</Link>
              <Link href="/auth/signup" className="btn-primary text-[13px] py-2 px-4">Sign up</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden ml-auto p-2 text-[#666] hover:text-brand transition-colors"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#FFE8DC] bg-white px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "text-[14px] font-medium px-4 py-2.5 rounded-lg transition-all duration-150",
                  isActive ? "bg-brand text-white" : "text-[#666] hover:bg-brand-50 hover:text-brand"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="h-px bg-[#F0EAE6] my-2" />
          {user ? (
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-brand rounded-full flex items-center justify-center">
                  <User size={13} className="text-white" />
                </div>
                <span className="text-[13px] font-medium text-[#333]">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-[13px] text-[#999] hover:text-red-500 transition-colors"
              >
                <LogOut size={15} /> Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link href="/auth/login" className="btn-outline text-[13px] py-2 px-4 flex-1 text-center">Login</Link>
              <Link href="/auth/signup" className="btn-primary text-[13px] py-2 px-4 flex-1 text-center">Sign up</Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
