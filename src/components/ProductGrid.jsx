import ProductCard from "./ProductCard";

export default function ProductGrid({ products, emptyMessage }) {
  if (!products || products.length === 0) {
    return (
      <div className="px-4 py-12 text-center w-full">
        <div className="text-5xl mb-4">😔</div>
        <p className="text-xl font-medium text-gray-900 mb-2">
          No products found
        </p>
        <p className="text-sm text-gray-600">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 px-4 py-4 w-full">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
