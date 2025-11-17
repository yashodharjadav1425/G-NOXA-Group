"use client";
import React from "react";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Category from "@/Components/Home/Category";
import ProductsSection from "@/Components/Home/ProductsSection";
import HSNCodeRange from "@/Components/Home/HSNCodeRange";
import BackToTop from '@/Components/BackToTop';

export default function Home() {
  // Refs for animations
  const bannerTextRef = useRef(null);
  const bannerButtonRef = useRef(null);
  const bannerSvgRef = useRef(null);

  const companyDetails = [
    { title: "Nature of Business", image: "/images/icons/share.png", value: "Service Provider" },
    { title: "GST Registration Date", image: "/images/icons/document.png", value: "03-07-2017" },
    { title: "Import Export Code", image: "/images/icons/export.png", value: "AMOPP2076P" },
    { title: "GST Number", image: "/images/icons/discount.png", value: "24AMOPP2076P1ZC" },
    { title: "IndiaMART Certi.", image: "/images/icons/certificate.png", value: "Trust Seal Verified" },
  ];

  

  return (
    <main>
      {/* Banner Section */}
      <section className="relative w-full h-[65vh] bg-[var(--color-slate-900)] text-white px-8 md:px-16 lg:px-24 pt-24 pb-16 md:mt-20 overflow-hidden md:rounded-b-[20%] flex items-center">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between w-full gap-8">

          {/* Left Side - Text */}
          <div className="relative z-10 flex-1 max-w-xl space-y-6">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              G-Noxa Group
            </h1>
            <p className="text-gray-200 text-lg md:text-xl leading-relaxed">
              Leading Manufacturer of{" "}
              <span className="font-semibold text-white">Bromelain Powder</span>,{" "}
              <span className="font-semibold text-white">Pepsin Powder</span>, and{" "}
              <span className="font-semibold text-white">Herbal Extracts</span>. <br />
              Delivering excellence in biochemicals since 2017.
            </p>
            <button className="px-8 py-3.5 bg-gradient-to-r from-[#C4A05B] to-[#B58F45] text-white font-bold rounded-full shadow-lg hover:shadow-2xl hover:scale-105 hover:from-[#B58F45] hover:to-[#A67D3F] transition-all duration-300 relative overflow-hidden group">
              <span className="relative z-10 flex items-center gap-2">
                Explore Products
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
            </button>
          </div>



          {/* Right Side - SVG */}
          <div className="relative z-10 flex-1 hidden md:flex justify-end">
            <svg width="500" height="400" viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg" className="rounded-2xl drop-shadow-2xl">
              <defs>
                <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#C4A05B', stopOpacity: 0.8 }} />
                  <stop offset="100%" style={{ stopColor: '#B58F45', stopOpacity: 1 }} />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Background - transparent */}
              <rect width="500" height="400" fill="transparent" rx="20" />

              {/* Decorative circles - gold and magenta */}
              <circle cx="80" cy="80" r="60" fill="#C4A05B" opacity="0.1" />
              <circle cx="420" cy="320" r="80" fill="#D83D9F" opacity="0.08" />
              <circle cx="450" cy="100" r="40" fill="#C4A05B" opacity="0.12" />

              {/* Main Laboratory Flask */}
              <g filter="url(#glow)">
                {/* Flask body */}
                <path d="M220 90 L220 160 L175 300 C175 335 195 355 250 355 C305 355 325 335 325 300 L280 160 L280 90 Z"
                  fill="url(#liquidGrad)" stroke="#C4A05B" strokeWidth="3" opacity="0.9" />

                {/* Flask neck */}
                <rect x="230" y="50" width="40" height="45" fill="#B58F45" stroke="#C4A05B" strokeWidth="2" opacity="0.85" />
                <ellipse cx="250" cy="50" rx="22" ry="6" fill="#C4A05B" stroke="#B58F45" strokeWidth="2" />

                {/* Liquid level indicator */}
                <ellipse cx="250" cy="240" rx="55" ry="8" fill="#C4A05B" opacity="0.5" />

                {/* Bubbles */}
                <circle cx="230" cy="270" r="10" fill="#F8FAFC" opacity="0.6">
                  <animate attributeName="cy" values="270;240;270" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0.2;0.6" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="270" cy="290" r="8" fill="#F8FAFC" opacity="0.5">
                  <animate attributeName="cy" values="290;260;290" dur="4s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.5;0.2;0.5" dur="4s" repeatCount="indefinite" />
                </circle>
                <circle cx="250" cy="310" r="6" fill="#F8FAFC" opacity="0.4">
                  <animate attributeName="cy" values="310;280;310" dur="3.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.4;0.1;0.4" dur="3.5s" repeatCount="indefinite" />
                </circle>
              </g>

              {/* Chemical formula text */}
              <text x="100" y="340" fill="#C4A05B" fontSize="24" fontFamily="Arial" fontWeight="bold" opacity="0.7">
                C₁₂H₂₂O₁₁
              </text>
              <text x="350" y="370" fill="#D83D9F" fontSize="20" fontFamily="Arial" fontWeight="bold" opacity="0.6">
                H₂O
              </text>
            </svg>
          </div>
        </div>

      </section>

      {/* Info Cards Section */}
      <section className="w-full bg-gray-50 py-10 px-4 md:px-12 hidden md:block">
        <div className="max-w-7xl mx-auto">

          <div className="grid sm:grid-cols-1 lg:grid-cols-5 gap-8">
            {companyDetails.map((item, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl shadow-lg hover:shadow-lg border border-gray-100 p-4 flex flex-row justify-between 
                 transition-all duration-300 transform hover:-translate-y-1 hover:bg-gradient-to-b hover:from-blue-50 hover:to-black-100"
              >

                <img src={item.image} className="h-10 w-10" />
                <div>

                  <h3 className="text-xs text-gray-600 font-medium uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-base font-semibold text-gray-900 mt-1 group-hover:text-black-700 transition-all">
                    {item.value}
                  </p>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>



      {/* Categories Section */}
      <Category />

      {/* Products Section */}
      <ProductsSection />

      {/* HSN Code Range Section */}
      <HSNCodeRange />

      <BackToTop />

    </main>
  );
}