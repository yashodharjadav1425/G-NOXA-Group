"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaPhone, FaEnvelope } from "react-icons/fa";

const DEFAULT_CONTACT = {
  phone: "+91 85305 91537 / +91 81607 84600",
  email: "info@gnoxagroup.com",
};

export default function Header() {

  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // active after 50px scroll
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    // { href: "/services", label: "Services" },
    { href: "/aboutus", label: "About Us" },
    { href: "/contactus", label: "Contact Us" },
  ];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-500
        ${scrolled
          ? "bg-[var(--color-slate-900)] backdrop-blur-md bg-opacity-95"
          : "bg-[var(--color-slate-900)]"
        }`}
    >
      {/* Top Bar */}
      <div
        className={`w-full bg-[var(--color-slate-800)] text-[var(--color-text-secondary)] text-sm border-b border-[var(--color-border)] border-opacity-10 hidden lg:block transition-all duration-500 ${
          scrolled ? "opacity-0 h-0 overflow-hidden" : "opacity-100 h-auto"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-[var(--color-text-light)] opacity-80">
              {/* <span className="text-[var(--color-gold)]">★</span> */}
              <span className="font-poppins">
                {/* Leading Manufacturer of Premium Chemical Solutions */}
                Trusted Partner in Global Chemical Trade and Distribution

              </span>
            </div>
            <div className="flex items-center gap-6">
              <Link
                href={`tel:${DEFAULT_CONTACT.phone}`}
                className="inline-flex items-center gap-2 text-[var(--color-text-light)] hover:text-[var(--color-gold)] transition-all duration-300 group"
              >
                <FaPhone className="group-hover:scale-110 transition-transform duration-300" />
                <span className="font-roboto">{DEFAULT_CONTACT.phone}</span>
              </Link>
              <Link
                href={`mailto:${DEFAULT_CONTACT.email}`}
                className="inline-flex items-center gap-2 text-[var(--color-text-light)] hover:text-[var(--color-magenta)] transition-all duration-300 group"
              >
                <FaEnvelope className="group-hover:scale-110 transition-transform duration-300" />
                <span className="font-roboto">{DEFAULT_CONTACT.email}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        aria-label="Main navigation"
        className="transition-all duration-500 py-3"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center group relative">
            <img
              src="/logo/logo.png"
              alt="G-Noxa Group"
              className={`object-contain drop-shadow-2xl transition-all duration-500 group-hover:scale-105 ${scrolled ? "h-16 md:h-18" : "h-18 md:h-20"
                }`}
            />
            <div className="absolute inset-0 bg-[var(--color-gold)] opacity-0 group-hover:opacity-10 rounded-full blur-xl transition-opacity duration-300"></div>
          </Link>

          {/* Nav Links (Desktop) */}
          <ul className="hidden lg:flex items-center gap-2 flex-1 justify-center">
            {navLinks.map((link, index) => {
              const isActive = pathname === link.href;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative px-5 py-2.5 text-base font-medium font-poppins transition-all duration-300 group rounded-lg ${isActive
                      ? "text-[var(--color-gold)]"
                      : "text-[var(--color-text-light)] hover:text-[var(--color-gold)]"
                      }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 ${isActive
                        ? "w-3/4 bg-[var(--color-gold)]"
                        : "w-0 bg-[var(--color-gold)] group-hover:w-3/4"
                        }`}
                    ></span>

                  </Link>
                </li>
              )
            })}
          </ul>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <button className="px-6 py-2.5 bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-dark)] text-white text-base font-semibold font-poppins rounded-full hover:bg-[#B58F45] hover:scale-105 transition-all duration-300 relative overflow-hidden group">
              <span className="relative z-10">Get Quote</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((s) => !s)}
              className={`p-2 rounded-lg transition-all duration-300 focus:outline-none focus:bg-transparent active:bg-transparent ${
                menuOpen ? "" : "hover:bg-[var(--color-gold)] hover:bg-opacity-20"
              }`}
              aria-label="Toggle menu"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span
                  className={`block w-full h-0.5 bg-[var(--color-gold)] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[9px]" : ""
                    }`}
                />
                <span
                  className={`block w-full h-0.5 bg-[var(--color-gold)] transition-all duration-300 ${menuOpen ? "opacity-0" : ""
                    }`}
                />
                <span
                  className={`block w-full h-0.5 bg-[var(--color-gold)] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[9px]" : ""
                    }`}
                />

              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden bg-[var(--color-slate-800)] border-t border-[var(--color-border)] border-opacity-10 overflow-hidden transition-all duration-500 ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <ul className="px-4 py-3 space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block px-4 py-3 rounded-lg font-medium font-poppins transition-all duration-300
                    ${isActive
                        ? "text-[var(--color-gold)]"
                        : "text-[var(--color-text-light)] hover:text-[var(--color-gold)]"
                      }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

            <li className="pt-2">
              <button className="w-full px-4 py-3 bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-dark)] text-white font-semibold font-poppins rounded-lg hover:scale-[1.02] transition-all duration-300">
                Get Quote
              </button>
            </li>
          </ul>

        </div>

      </nav>
    </header>
  );
}
