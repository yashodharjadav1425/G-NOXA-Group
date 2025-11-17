"use client";
import { useState } from "react";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import BackToTop from '@/Components/BackToTop';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: FaPhone,
      title: "Phone Number",
      details: [
        "+91 85305 91537 / +91 81607 84600"
      ]
    },
    {
      icon: FaEnvelope,
      title: "Email Address",
      details: [
        "info@gnoxachemical.com"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)] pt-20">
      
      {/* Hero Section */}
      <section className="relative bg-[var(--color-slate-900)] text-white py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Get In Touch</h1>
          <div className="flex items-center justify-center gap-1 mt-4">
            <div className="w-2 h-2 bg-[var(--color-gold)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-gold)] rounded-full"></div>
            <div className="w-3 h-3 bg-[var(--color-gold)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-gold)] rounded-full"></div>
            <div className="w-2 h-2 bg-[var(--color-gold)] rounded-full"></div>
          </div>
          <p className="text-lg md:text-xl text-gray-300 mt-6 max-w-3xl mx-auto">
            Get in touch with us for any inquiries or business opportunities
          </p>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="bg-white py-8 md:py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Contact Form */}
            <div className="bg-[var(--color-slate-900)] shadow-xl p-6 md:p-8 border-2 border-gray-200">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Let's Talk with G-Noxa</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name *"
                    required
                    className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 focus:outline-none focus:border-[var(--color-gold)] transition-colors text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address *"
                    required
                    className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 focus:outline-none focus:border-[var(--color-gold)] transition-colors text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 focus:outline-none focus:border-[var(--color-gold)] transition-colors text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message *"
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 focus:outline-none focus:border-[var(--color-gold)] transition-colors resize-none text-white placeholder-gray-400"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[var(--color-gold)] hover:bg-[var(--color-gold-dark)] text-white px-6 py-3 font-semibold uppercase tracking-wide transition-colors duration-300 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information Block */}
            <div className="bg-white shadow-xl p-6 md:px-12 md:py-8 border-2 border-gray-200 space-y-8  mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-slate-900)] mb-6">Connect With Us</h2>
              
              {/* Phone Numbers */}
              <div className="flex items-start gap-4 pb-8 border-b border-gray-200">
                <div className="w-12 h-12 bg-[var(--color-gold)]/20 flex items-center justify-center flex-shrink-0">
                  <FaPhone className="text-lg text-[var(--color-slate-900)]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--color-slate-900)] mb-2">
                    Phone Number
                  </h3>
                  <p className="text-[var(--color-text-secondary)] text-sm">+91 85305 91537 / <br />+91 81607 84600</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 pb-8 border-b border-gray-200">
                <div className="w-12 h-12 bg-[var(--color-gold)]/20 flex items-center justify-center flex-shrink-0">
                  <FaEnvelope className="text-lg text-[var(--color-slate-900)]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--color-slate-900)] mb-2">
                    Email Address
                  </h3>
                  <p className="text-[var(--color-text-secondary)] text-sm">info@gnoxagroup.com</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--color-gold)]/20 flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-lg text-[var(--color-slate-900)]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--color-slate-900)] mb-2">
                    Our Location
                  </h3>
                  <p className="text-[var(--color-text-secondary)] text-sm mb-1">FF/105, Coral Complex, Sola Science City Road</p>
                  <p className="text-[var(--color-text-secondary)] text-sm">Sola, Ahmedabad – 380060, Gujarat, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-white px-0">
        <div className="bg-white shadow-xl overflow-hidden border-2 border-gray-200 h-[500px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.5873252483293!2d72.50767617509355!3d23.07558627913668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9cb70aef5deb%3A0xcd8c1af320a74c50!2sCoral%20Complex!5e0!3m2!1sen!2sin!4v1763100736568!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="G-Noxa Chemical Location"
          ></iframe>
        </div>
      </section>

      <BackToTop />

    </div>
  );
}
