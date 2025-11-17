import Link from "next/link";

export default function CategoryCard({ category }) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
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
  );
}
