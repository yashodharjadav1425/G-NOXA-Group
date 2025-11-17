"use client";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/aboutus", label: "About Us" },
    // { href: "/services", label: "Services" },
    { href: "/contactus", label: "Contact Us" },
  ];


  return (
    <footer className="w-full relative overflow-hidden bg-[var(--color-slate-900)] text-white">
      {/* Top Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-gold)] via-[var(--color-magenta)] to-[var(--color-gold)]" />

      {/* Footer Content */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 py-10 md:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">

        {/* Brand Section */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="flex items-center justify-center mb-4">
            <div className="relative w-32 h-32">
              <img
                src="/logo/logo.png"
                alt="G-Noxachemical Logo"
                className="object-contain w-full h-full"
              />
            </div>
          </div>

          <p className="text-sm font-light leading-relaxed text-gray-300 mb-4 max-w-xs mx-auto lg:mx-0">
            Innovative chemical solutions with a commitment to quality, safety, and sustainability for a better tomorrow.
          </p>

        </div>

        {/* Quick Links */}
        <div className="text-center lg:text-left">
          <h3
            className="text-lg font-semibold mb-4"
            style={{ fontFamily: "var(--font-poppins)", color: "#FFFFFF" }}
          >
            Quick Links
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center text-base text-gray-300 transition-all duration-300 hover:text-[var(--color-gold)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-center lg:text-left">
          <h3
            className="text-lg font-semibold mb-4"
            style={{ fontFamily: "var(--font-poppins)", color: "#FFFFFF" }}
          >
            Contact Us
          </h3>
          <ul className="space-y-3">
            <li>
              <Link
                href="tel:+918530591537"
                className="group flex items-center justify-center lg:justify-start gap-3 text-base text-gray-300 transition-colors hover:text-[var(--color-gold)]"
              >
                <FaPhone className="w-4 h-4 rotate-95 text-[var(--color-gold)] transition-transform group-hover:rotate-12 flex-shrink-0" />
                <span>+91 85305 91537 /
                  +91 81607 84600</span>
              </Link>
            </li>
            <li>
              <Link
                href="mailto:info@gnoxachemical.com"
                className="group flex items-center justify-center lg:justify-start gap-3 text-base text-gray-300 transition-colors hover:text-[var(--color-gold)]"
              >
                <FaEnvelope className="w-4 h-4 text-[var(--color-gold)] transition-transform group-hover:scale-110 flex-shrink-0" />
                <span className="break-all">info@gnoxagroup.com</span>
              </Link>
            </li>
            <li className="flex items-start justify-center lg:justify-start gap-3 text-base text-gray-300">
              <FaMapMarkerAlt className="w-4 h-4 mt-1 text-[var(--color-gold)] flex-shrink-0" />
              <address className="not-italic leading-relaxed max-w-xs">
                FF/105, Coral Complex, Sola Science City Road, Ahmedabad – 380060, Gujarat, India
              </address>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-auto max-w-full">
        <div className="bg-white/20 h-px" />
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto max-w-full px-6 sm:px-8 lg:px-10 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p className="text-center md:text-left">
            © {currentYear} G-Noxa Group. All rights reserved. | Developed by{" "}
            <span
              className="font-semibold text-gray-200 hover:text-[var(--color-gold)] transition-colors"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              <Link href="https://alliedge.com/">Alliedge Technologies Pvt Ltd</Link>
            </span>
          </p>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[var(--color-gold)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--color-gold)] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
