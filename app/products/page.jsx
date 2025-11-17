"use client";
import { useEffect, useState } from "react";
import ProductSlider from "@/Components/Sliders/ProductSlider";
import BackToTop from '@/Components/BackToTop';

export default function ProductsPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("/data/product.json")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((error) => console.error("Error fetching JSON:", error));
  }, []);

  return (
    <main className="max-w-full mx-auto p-6 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto">
        {categories.map((cat, index) => (
        <ProductSlider key={index} title={cat.category} products={cat.products} />
      ))}
      </div>
      <BackToTop />
    </main>
  );
}
