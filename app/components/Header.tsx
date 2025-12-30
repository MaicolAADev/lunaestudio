"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const navItems = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#talento", label: "Talento" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 backdrop-blur-xl ${
        isScrolled ? "bg-white/80 shadow-lg shadow-black/5" : "bg-white/50"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="#inicio" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/70 bg-white shadow-sm shadow-black/5">
            <Image
              src="/logo.png"
              alt="Luna Studio logo"
              width={42}
              height={42}
              className="rounded-lg object-contain"
              priority
            />
          </div>
          <div className="leading-tight">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Robledo
            </p>
            <p className="text-lg font-semibold text-slate-900">Luna Studio</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="#talento" className="btn-primary text-xs md:text-sm">
          Trabaja con nosotros
        </Link>
      </div>
    </header>
  );
}
