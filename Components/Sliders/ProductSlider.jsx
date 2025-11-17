"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";
import ProductCard from "@/Components/Cards/ProductCard";
import next from "next";

export default function ProductSlider({ title, products }) {
  return (
    <section className="my-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-black">{title}</h2>
        <button className="font-roboto font-light text-gray-900 border-b-2 border-gray-900 bg-[#C4A05B] p-2 text-sm md:rounded-sm md:p-2">
          <Link href='/ProductDetails'>
            View more products
          </Link>
        </button>
      </div>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={4}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}

        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {products.map((product, index) => (
          <SwiperSlide key={index}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
