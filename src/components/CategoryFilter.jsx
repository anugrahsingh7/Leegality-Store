"use client";

export default function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
        Category
      </h3>
      <div className="space-y-1">
        <button
          onClick={() => onCategoryChange("all")}
          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
            selectedCategory === "all"
              ? "bg-[#febd69] text-gray-900 font-medium"
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          All Categories
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors capitalize ${
              selectedCategory === category
                ? "bg-[#febd69] text-gray-900 font-medium"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
