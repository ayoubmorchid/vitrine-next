"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const socialLinks = ["in", "X", "f", "ig"];

  return (
    <footer className="bg-[#0b1f3a] text-white/75">
      <div className="border-b border-yellow-500/20">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 flex items-center justify-center bg-yellow-500 rounded-sm">
                <span className="text-[#0b1f3a] font-bold">A</span>
              </div>
              <span className="text-white font-semibold text-lg">
                Apex Global
              </span>
            </div>

            <p className="text-sm leading-7 mb-6">
              Delivering world-class business solutions across industries since
              1998. Trusted by leading corporations worldwide.
            </p>

            <div className="flex gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="w-9 h-9 border border-white/20 rounded-sm flex items-center justify-center text-white/60 hover:text-yellow-500 hover:border-yellow-500 transition text-xs font-bold uppercase"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Company</h4>
            <ul className="flex flex-col gap-3 text-sm">
              {[
                ["About Us", "/about"],
                ["Our Services", "/services"],
                ["Projects", "/projects"],
                ["News & Insights", "/news"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-yellow-500 transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Services</h4>
            <ul className="flex flex-col gap-3 text-sm">
              {[
                "Strategic Consulting",
                "Digital Transformation",
                "Financial Advisory",
                "Operations Management",
                "Risk & Compliance",
                "Technology Solutions",
              ].map((service) => (
                <li key={service}>
                  <Link href="/services" className="hover:text-yellow-500 transition">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Contact Us</h4>

            <div className="flex flex-col gap-4 text-sm">
              <div className="flex gap-3 items-start">
                <MapPin size={15} className="text-yellow-500 mt-1" />
                <span>
                  One World Trade Center
                  <br />
                  New York, NY 10007
                </span>
              </div>

              <div className="flex gap-3 items-start">
                <Phone size={15} className="text-yellow-500 mt-1" />
                <span>+1 (212) 555-0198</span>
              </div>

              <div className="flex gap-3 items-start">
                <Mail size={15} className="text-yellow-500 mt-1" />
                <span>info@apexglobal.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p>© 2026 Apex Global Inc. All rights reserved.</p>

        <div className="flex gap-6 text-white/50">
          <a href="#" className="hover:text-yellow-500 transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-yellow-500 transition">
            Terms of Service
          </a>
          <a href="#" className="hover:text-yellow-500 transition">
            Cookie Policy
          </a>
        </div>
      </div>
    </footer>
  );
}