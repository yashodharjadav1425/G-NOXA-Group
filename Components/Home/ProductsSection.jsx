"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ProductCard from "../Cards/ProductCard";
import productData from "../../public/data/product.json";

gsap.registerPlugin(ScrollTrigger);

const ProductsSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const decorRef = useRef(null);
  const descRef = useRef(null);
  const firstSliderRef = useRef(null);
  const secondSliderRef = useRef(null);
  const viewAllRef = useRef(null);

  // Extract all products from categories
  const allProducts = productData.flatMap(category => 
    category.products || []
  );
  
  // Split products into two groups
  const firstGroupProducts = allProducts.slice(0, Math.ceil(allProducts.length / 2));
  const secondGroupProducts = allProducts.slice(Math.ceil(allProducts.length / 2));

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(headingRef.current, { y: -50, opacity: 0 });
      gsap.set(decorRef.current, { scale: 0, opacity: 0 });
      gsap.set(descRef.current, { y: 30, opacity: 0 });
      gsap.set(firstSliderRef.current, { x: -100, opacity: 0 });
      gsap.set(secondSliderRef.current, { x: 100, opacity: 0 });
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
      .to(firstSliderRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.4")
      .to(secondSliderRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.6")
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
    <section ref={sectionRef} className="bg-white py-6 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-6">
          <h2 ref={headingRef} className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-slate-900)] mb-3">
            Chemical Products
          </h2>
          <div ref={decorRef} className="flex items-center justify-center gap-1 mt-2">
            <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-3 h-3 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
          </div>
          <p ref={descRef} className="text-[var(--color-text-secondary)] mt-2 text-base md:text-lg max-w-2xl mx-auto">
            Explore our premium range of biochemicals and herbal extracts
          </p>
        </div>

        {/* First Slider - Right to Left */}
        <div ref={firstSliderRef} className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl md:text-2xl font-bold text-[var(--color-slate-900)]">
              Top Quality Chemicals
            </h3>
            {/* Custom Navigation Buttons for First Slider */}
            <div className="hidden md:flex gap-2">
              <button className="swiper-button-prev-first w-10 h-10 flex items-center justify-center bg-[var(--color-slate-900)] text-white rounded-md hover:bg-[var(--color-gold)] transition-all duration-300 shadow-md">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button className="swiper-button-next-first w-10 h-10 flex items-center justify-center bg-[var(--color-slate-900)] text-white rounded-md hover:bg-[var(--color-gold)] transition-all duration-300 shadow-md">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              prevEl: '.swiper-button-prev-first',
              nextEl: '.swiper-button-next-first',
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              reverseDirection: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 25,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}
            className="pb-8"
          >
            {firstGroupProducts.map((product, index) => (
              <SwiperSlide key={index}>
                <ProductCard product={product} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Second Slider - Left to Right */}
        <div ref={secondSliderRef} className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl md:text-2xl font-bold text-[var(--color-slate-900)]">
              Essential Range
            </h3>
            {/* Custom Navigation Buttons for Second Slider */}
            <div className="hidden md:flex gap-2">
              <button className="swiper-button-prev-second w-10 h-10 flex items-center justify-center bg-[var(--color-slate-900)] text-white rounded-md hover:bg-[var(--color-gold)] transition-all duration-300 shadow-md">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button className="swiper-button-next-second w-10 h-10 flex items-center justify-center bg-[var(--color-slate-900)] text-white rounded-md hover:bg-[var(--color-gold)] transition-all duration-300 shadow-md">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              prevEl: '.swiper-button-prev-second',
              nextEl: '.swiper-button-next-second',
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              reverseDirection: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 25,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}
            className="pb-8"
          >
            {secondGroupProducts.map((product, index) => (
              <SwiperSlide key={index + firstGroupProducts.length}>
                <ProductCard 
                  product={product} 
                  index={index + firstGroupProducts.length} 
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* View All Button */}
        <div ref={viewAllRef} className="flex justify-center mt-4">
          <Link href="/products" className="group relative inline-flex items-center gap-3 px-8 py-3 bg-[var(--color-slate-900)] text-white font-semibold text-base rounded-lg overflow-hidden transition-all duration-300 hover:bg-[var(--color-gold)] hover:shadow-xl hover:-translate-y-1">
            <span className="relative z-10">View All Products</span>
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

export default ProductsSection;
