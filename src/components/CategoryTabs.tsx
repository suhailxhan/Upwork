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
      {/* Category Tab Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#D5E0D5]">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors relative cursor-pointer ${
                isActive
                  ? 'text-[#14A800] border-b-2 border-[#14A800] -mb-[1px]'
                  : 'text-[#5E6D55] hover:text-[#001E00]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Sub-Specialty Pills with Available Talent Counts */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {subSpecialties.map((sub) => {
          const isSelected = activeSubSpecialty === sub.name;
          return (
            <button
              key={sub.name}
              onClick={() => onSelectSubSpecialty(sub.name)}
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs rounded-full border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#14A800] text-white border-[#14A800] shadow-sm font-semibold'
                  : 'bg-[#F2F7F2] text-[#001E00] border-[#D5E0D5] hover:border-[#001E00]'
              }`}
            >
              <span>{sub.name}</span>
              <span className={`text-[11px] ${isSelected ? 'text-white/80' : 'text-[#5E6D55]'}`}>
                · {sub.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
