"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CategoryCard from "@/Components/Cards/CategoryCard";

gsap.registerPlugin(ScrollTrigger);

const categoryData = {
  "categories": [
    {
      "category_name": "Pharmaceutical Enzyme",
      "description": "Prominent & Leading Manufacturer from Ahmedabad, we offer Papain Food Enzymes, Pepsin Enzyme Powder, Pharmaceutical Serratiopeptidase Enzyme, Pharmaceutical Lysozyme Enzyme, Pharmaceutical Trypsin Enzyme and Nattokinase Pharmaceutical Enzyme."
    },
    {
      "category_name": "Industrial Chemicals",
      "description": "Providing you the best range of Potassium Nitrate Powder, Magnesium Nitrate Powder, Manganese Chloride Tetrahydrate, Potassium Chloride Kcl, Sodium Nitrate Powder and Ferrous Sulphate with effective & timely delivery."
    },
    {
      "category_name": "Calcium Powder",
      "description": "Prominent & Leading Manufacturer from Ahmedabad, we offer Dicalcium Phosphate Dihydrate, Tricalcium Phosphate Powder, Dicalcium Phosphate Anhydrous, Calcium Sulfate Powder and Calcium Carbonate Powder."
    },
    {
      "category_name": "Hyaluronic Acid",
      "description": "We are a leading Manufacturer of Hyalluronic Acid Powder and Sodium Hyaluronate Powder from Ahmedabad, India."
    },
    {
      "category_name": "Hyaluronic Acid Injection",
      "description": "We are a leading Manufacturer of Sodium Hyaluronate Injection from Ahmedabad, India."
    },
    {
      "category_name": "Probiotic",
      "description": "Offering you a complete choice of products which include Lactobacillus Reuteri Probiotics and Bacillus Subtilis Powder."
    },
    {
      "category_name": "Carbonate",
      "description": "A carbonate is a salt of carbonic acid (H₂CO₃), or an organic compound containing the carbonate group (O=C(-O-)₂). It contains the carbonate ion CO₃²⁻, important in geology, chemistry, and biology."
    },
    {
      "category_name": "Edta Acid",
      "description": "Pioneers in the industry, we offer Commercial Edta Zinc from India."
    }
  ]
};

const Category = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const decorRef = useRef(null);
  const descRef = useRef(null);
  const gridRef = useRef(null);
  const viewAllRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(headingRef.current, { y: -50, opacity: 0 });
      gsap.set(decorRef.current, { scale: 0, opacity: 0 });
      gsap.set(descRef.current, { y: 30, opacity: 0 });
      gsap.set(gridRef.current, { y: 80, opacity: 0 });
      gsap.set(viewAllRef.current, { scale: 0, opacity: 0 });

      // Create animation timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play none none reset",
        }
      });

      tl.to(headingRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      })
      .to(decorRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
      }, "-=0.4")
      .to(descRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
      }, "-=0.3")
      .to(gridRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.4")
      .to(viewAllRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.5)",
      }, "-=0.3");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--color-background)] py-6 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-4 md:mb-6">
          <h2 ref={headingRef} className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-slate-900)] mb-3">
            Explore Our Product Categories
          </h2>
          <div ref={decorRef} className="flex items-center justify-center gap-1 mt-2">
            <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-3 h-3 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
          </div>
          <p ref={descRef} className="text-[var(--color-text-secondary)] mt-2 text-base md:text-lg max-w-2xl mx-auto">
            Discover our comprehensive range of high-quality biochemicals and herbal extracts
          </p>
        </div>

        {/* Responsive Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categoryData.categories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="p-6 flex flex-col h-full">
                <h3 className="text-xl font-bold text-[var(--color-slate-900)] mb-3">
                  {category.category_name}
                </h3>
                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed flex-grow line-clamp-4">
                  {category.description}
                </p>
                <Link 
                  href="/products" 
                  className="mt-4 inline-flex items-center text-[var(--color-gold)] font-semibold hover:text-[var(--color-gold-dark)] transition-colors"
                >
                  View Products
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div ref={viewAllRef} className="flex justify-center mt-6">
          <Link href="/products" className="group relative inline-flex items-center gap-3 px-8 py-3 bg-[var(--color-slate-900)] text-white font-semibold text-base rounded-lg overflow-hidden transition-all duration-300 hover:bg-[var(--color-gold)] hover:shadow-xl hover:-translate-y-1">
            <span className="relative z-10">View All Categories</span>
            <svg
              className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            {/* Animated background effect */}
            <span className="absolute inset-0 w-0 bg-[var(--color-gold)] transition-all duration-300 ease-out group-hover:w-full"></span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Category;
