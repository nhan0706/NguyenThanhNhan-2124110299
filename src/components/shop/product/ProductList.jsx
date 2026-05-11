
import ProductCard from "./ProductCard";

export default function ProductList({ products, title }) {
  return (
    <div className="w-full">
      {title && (
        <div className="mb-8 lg:mb-10">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 text-center lg:text-left" style={{ fontFamily: 'var(--font-heading)' }}>
            {title}
          </h2>
          <div className="mt-2 flex justify-center lg:justify-start">
            <div className="w-12 h-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-400"></div>
          </div>
        </div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 auto-rows-max">
        {products.map((p, index) => (
          <div 
            key={p.product_id || p.id || p.slug} 
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}