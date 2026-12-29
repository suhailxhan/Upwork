import React from 'react';

interface CategoryTabsProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  subSpecialties: { name: string; count: string }[];
  activeSubSpecialty: string;
  onSelectSubSpecialty: (sub: string) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  subSpecialties,
  activeSubSpecialty,
  onSelectSubSpecialty
}) => {
  return (
    <div className="space-y-4">
      {/* Category Horizontal Tabs */}
      <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-2 border-b border-[#D5E0D5]">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#001E00] text-white font-semibold'
                  : 'text-[#5E6D55] hover:text-[#001E00] hover:bg-[#F2F7F2]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Sub-Specialty Pill Row with Real-Time Counts */}
      <div className="flex flex-wrap items-center gap-2">
        {subSpecialties.map((sub) => {
          const isSelected = activeSubSpecialty === sub.name;
          return (
            <button
              key={sub.name}
              type="button"
              onClick={() => onSelectSubSpecialty(sub.name)}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#F2F7F2] text-[#001E00] border-[#14A800] font-semibold'
                  : 'bg-white text-[#5E6D55] border-[#D5E0D5] hover:border-[#001E00] hover:text-[#001E00]'
              }`}
            >
              <span>{sub.name}</span>
              <span className="text-[#5E6D55] ml-1">· {sub.count} available</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
