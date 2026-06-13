"use client";

export default function BrandFilter({ brands, selectedBrands, onBrandToggle }) {
  if (!brands || brands.length === 0) return null;

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
        Brand
      </h3>
      <div className="space-y-1">
        {brands.map((brand) => (
          <label
            key={brand}
            className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <div className="relative flex items-center">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => onBrandToggle(brand)}
                className="w-4 h-4 text-[#febd69] border-gray-300 rounded focus:ring-[#febd69] cursor-pointer"
              />
            </div>
            <span className="text-sm text-gray-700">{brand}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
