import React from 'react'
import Link from 'next/link';

export const ProductHome = ({ index, cat }) => {
    return (
        <div className="group bg-white border-2 border-gray-200 rounded-lg transition-all duration-300 overflow-hidden hover:border-[var(--color-gold)]">
            {/* Image Container */}
            <div className="relative w-full h-48 bg-white border-b border-gray-100 overflow-hidden">
                <img
                    src={cat.image || "/images/products/image1.png"}
                    alt={cat.category}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
            </div>

            {/* Content */}
            <div className="p-3 bg-gradient-to-b from-white to-gray-50">
                
                <h4 className="text-lg font-bold text-[var(--color-slate-900)] mb-1 line-clamp-2 min-h-[44px]">
                    {cat.category}
                </h4>
                <p className="text-sm text-[var(--color-text-secondary)] mb-3 line-clamp-3 leading-relaxed min-h-[60px]">
                    {cat.description}
                </p>

                {/* View Details Button */}
                <Link href="/products" className="flex items-center justify-center w-full px-3 py-2 border-2 border-[var(--color-slate-900)] text-[var(--color-slate-900)] font-semibold text-sm rounded hover:bg-[var(--color-slate-900)] hover:text-white transition-all duration-300 group/btn">
                    View Details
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

export default ProductHome;