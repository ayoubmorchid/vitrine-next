"use client";

import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0b1f3a] text-white">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="font-bold text-xl">
            Apex Global
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="uppercase text-sm">
              Home
            </Link>

            <Link href="/about" className="uppercase text-sm">
              About
            </Link>

            <Link href="/services" className="uppercase text-sm">
              Services
            </Link>

            <Link href="/projects" className="uppercase text-sm">
              Projects
            </Link>

            <Link href="/news" className="uppercase text-sm">
              News
            </Link>

            <Link href="/contact" className="uppercase text-sm">
              Contact
            </Link>
          </nav>

          <Link
            href="/contact"
            className="hidden lg:block bg-yellow-500 text-[#0b1f3a] px-5 py-2 font-semibold"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </header>
  );
}