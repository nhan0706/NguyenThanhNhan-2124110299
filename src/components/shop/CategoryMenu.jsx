"use client";


export default function CategoryMenu({ categories, onSelectCategory, selectedCategory }) {
  const handleCategoryClick = (categoryName) => {
    onSelectCategory(categoryName);
  };

  return (
    <div className="space-y-3 mb-6">
      <h2 className="text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-2.5">Danh mục</h2>
      <div className="flex flex-col gap-1.5">
        {/* "Tất cả" button */}
        <button
          onClick={() => handleCategoryClick(null)}
          className={`text-left px-3.5 py-2.5 rounded-xl font-medium transition-all duration-300 text-sm truncate ${
            selectedCategory === null
              ? "bg-stone-900 text-white shadow-md"
              : "text-stone-600 hover:bg-amber-50 hover:text-amber-800"
          }`}
        >
          Toàn bộ thực đơn
        </button>

        {/* Category buttons */}
        {categories &&
          categories.map((cat) => (
            <button
              key={cat.cat_id}
              onClick={() => handleCategoryClick(cat.cat_name)}
              className={`text-left px-3.5 py-2.5 rounded-xl font-medium transition-all duration-300 text-sm truncate ${
                selectedCategory === cat.cat_name
                  ? "bg-stone-900 text-white shadow-md"
                  : "text-stone-600 hover:bg-amber-50 hover:text-amber-800"
              }`}
              title={cat.cat_name}
            >
              {cat.cat_name}
            </button>
          ))}
      </div>
    </div>
  );
}
