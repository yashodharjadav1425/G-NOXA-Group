import React from 'react'
import Link from 'next/link'

export const ProductCard = ({index, product}) => {
    return (
        <div className="group bg-white border-2 border-gray-200 rounded-lg shadow-lg transition-all duration-300 overflow-hidden hover:border-[var(--color-gold)]">
            {/* Image Container */}
            <div className="relative w-full h-48 bg-white border-b border-gray-100 overflow-hidden">
                <img
                    src={product.image || "/images/products/image1.png"}
                    alt={product.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
            </div>

            {/* Content */}
            <div className="p-3 bg-gradient-to-b from-white to-gray-50">
                
                <h4 className="text-lg font-bold text-[var(--color-slate-900)] mb-0 line-clamp-2 min-h-[44px]">
                    {product.name}
                </h4>
                
                <p className="text-base font-semibold text-[var(--color-slate-900)] mb-3">
                    Price: ₹ {product.price}/{product.unit}
                </p>

                {/* View Product Button */}
                <Link href={`/ProductDetails?id=${index}`} className="flex items-center justify-center w-full px-3 py-2 border-2 border-[var(--color-slate-900)] text-[var(--color-slate-900)] font-semibold text-sm rounded hover:bg-[var(--color-slate-900)] hover:text-white transition-all duration-300 group/btn">
                    View Product
                    <svg
                        className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </Link>
            </div>
        </div>
    )
}

export default ProductCard;
