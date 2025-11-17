"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HSNCodeRange = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const decorRef = useRef(null);
  const tableRef = useRef(null);
  const rowsRef = useRef([]);

  const hsnData = [
    {
      "HSN_Code": "3001",
      "HSN_Description": "Glands and other organs for organo-therapeutic uses, dried, whether or not powdered; extracts of glands or other organs or of their secretions for organo-therapeutic uses; heparin and its salts; other human or animal substances prepared for therapeutic or prophylactic uses, not elsewhere specified or included"
    },
    {
      "HSN_Code": "3002",
      "HSN_Description": "Human blood; animal blood prepared for therapeutic, prophylactic or diagnostic uses; antisera, other blood fractions and immunological products, whether or not modified or obtained by means of biotechnological processes; vaccines, toxins, cultures of microorganisms (excluding yeasts) and similar products"
    },
    {
      "HSN_Code": "3003",
      "HSN_Description": "Medicaments (excluding goods of heading 3002, 3005 or 3006) consisting of two or more constituents which have been mixed together for therapeutic or prophylactic uses, not put up in measured doses or in forms or packings for retail sale"
    },
    {
      "HSN_Code": "3004",
      "HSN_Description": "Medicaments (excluding goods of heading 3002, 3005 or 3006) consisting of mixed or unmixed products for therapeutic or prophylactic uses, put up in measured doses (including those in the form of transdermal administration systems) or in forms or packings for retail sale"
    },
    {
      "HSN_Code": "3006",
      "HSN_Description": "Pharmaceutical goods specified in note 4 to this chapter"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(headingRef.current, { y: -50, opacity: 0 });
      gsap.set(decorRef.current, { scale: 0, opacity: 0 });
      gsap.set(tableRef.current, { y: 80, opacity: 0 });
      gsap.set(rowsRef.current, { x: -50, opacity: 0 });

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
      .to(tableRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.3")
      .to(rowsRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      }, "-=0.4");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--color-background)] py-6 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-6">
          <h2 ref={headingRef} className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-slate-900)] mb-3">
            HSN Code Range
          </h2>
          <div ref={decorRef} className="flex items-center justify-center gap-1 mt-2">
            <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-3 h-3 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
          </div>
        </div>

        {/* HSN Code Table */}
        <div ref={tableRef} className="overflow-x-auto shadow-lg rounded-lg max-w-5xl mx-auto">
          <table className="w-full bg-white border-2 border-gray-200">
            <thead>
              <tr className="bg-[var(--color-slate-900)]">
                <th className="px-6 py-4 text-left text-sm md:text-base font-bold text-white uppercase tracking-wider border-b-2 border-[var(--color-gold)] border-r-2 border-r-gray-300">
                  HSN Code
                </th>
                <th className="px-6 py-4 text-left text-sm md:text-base font-bold text-white uppercase tracking-wider border-b-2 border-[var(--color-gold)]">
                  Description
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {hsnData.map((item, index) => (
                <tr 
                  key={index}
                  ref={(el) => (rowsRef.current[index] = el)}
                  className="hover:bg-[var(--color-background)] transition-colors duration-200"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-base md:text-lg font-bold text-[var(--color-slate-900)] border-r-2 border-r-gray-300">
                    {item.HSN_Code}
                  </td>
                  <td className="px-6 py-4 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {item.HSN_Description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default HSNCodeRange;
