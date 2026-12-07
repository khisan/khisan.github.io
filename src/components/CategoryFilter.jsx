export function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            role="tab"
            aria-selected={isActive}
            onClick={() => onCategoryChange(category)}
            className={`rounded-full px-4 py-1 text-xs font-medium leading-4 border transition-colors ${
              isActive
                ? "bg-[#080808] text-white border-[#080808]"
                : "bg-white text-[#080808] border-[#E7E7E7] hover:bg-[#F3F3F3]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}