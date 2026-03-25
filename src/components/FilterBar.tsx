import { type FC, useEffect, useState } from "react";
import { Globe, Utensils, Leaf, ChevronDown } from "lucide-react";
import { useTaxonomy, useFilters } from "../hooks/useRecipes";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const FilterBar: FC = () => {
  const { categories, areas, ingredientsList, loading, loadTaxonomy } = useTaxonomy();
  const { activeFilters, setFilter, searchByLetter } = useFilters();

  const [ingredientSearch, setIngredientSearch] = useState("");
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showAreaDropdown, setShowAreaDropdown] = useState(false);

  useEffect(() => {
    if (categories.length === 0 && !loading) {
      loadTaxonomy();
    }
  }, [categories.length, loading, loadTaxonomy]);

  const handleIngredientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ingredientSearch.trim()) {
      setFilter("ingredient", ingredientSearch.trim());
      setIngredientSearch("");
    }
  };

  return (
    <div className="space-y-6">
      {/* ── Category / Area Dropdowns + Ingredient Search ── */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Category Dropdown */}
        <div className="relative">
          <button
            onClick={() => { setShowCategoryDropdown(!showCategoryDropdown); setShowAreaDropdown(false); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-sans font-bold tracking-wide transition-all duration-200 ${
              activeFilters.category
                ? "bg-primary text-on-primary border-primary shadow-md"
                : "bg-surface-container-low border-outline-variant/15 text-on-surface hover:bg-surface-container-highest"
            }`}
          >
            <Utensils size={14} />
            {activeFilters.category ? activeFilters.category : "Category"}
            {activeFilters.category && (
              <span 
                className="ml-1 px-1 opacity-70 hover:opacity-100 hover:text-red-300 transition-opacity" 
                onClick={(e) => { e.stopPropagation(); setFilter("category", null); }}
              >✕</span>
            )}
            <ChevronDown size={14} className={`transition-transform ${showCategoryDropdown ? "rotate-180" : ""}`} />
          </button>
          {showCategoryDropdown && (
            <div className="top-full left-0 z-50 absolute bg-surface-container-lowest shadow-black/20 shadow-xl mt-2 py-2 border border-outline-variant/10 rounded-2xl w-56 max-h-72 overflow-y-auto">
              {categories.map((cat) => (
                <button
                  key={cat.idCategory}
                  onClick={() => { setFilter("category", cat.strCategory); setShowCategoryDropdown(false); }}
                  className="flex items-center gap-3 hover:bg-surface-container-highest px-4 py-2.5 w-full text-left text-on-surface text-sm transition-colors"
                >
                  <img src={cat.strCategoryThumb} alt={cat.strCategory} className="rounded-lg w-8 h-8 object-cover" />
                  {cat.strCategory}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Area Dropdown */}
        <div className="relative">
          <button
            onClick={() => { setShowAreaDropdown(!showAreaDropdown); setShowCategoryDropdown(false); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-sans font-bold tracking-wide transition-all duration-200 ${
              activeFilters.area
                ? "bg-primary text-on-primary border-primary shadow-md"
                : "bg-surface-container-low border-outline-variant/15 text-on-surface hover:bg-surface-container-highest"
            }`}
          >
            <Globe size={14} />
            {activeFilters.area ? activeFilters.area : "Cuisine"}
            {activeFilters.area && (
              <span 
                className="ml-1 px-1 opacity-70 hover:opacity-100 hover:text-red-300 transition-opacity" 
                onClick={(e) => { e.stopPropagation(); setFilter("area", null); }}
              >✕</span>
            )}
            <ChevronDown size={14} className={`transition-transform ${showAreaDropdown ? "rotate-180" : ""}`} />
          </button>
          {showAreaDropdown && (
            <div className="top-full left-0 z-50 absolute bg-surface-container-lowest shadow-black/20 shadow-xl mt-2 py-2 border border-outline-variant/10 rounded-2xl w-48 max-h-72 overflow-y-auto">
              {areas.map((a) => (
                <button
                  key={a.strArea}
                  onClick={() => { setFilter("area", a.strArea); setShowAreaDropdown(false); }}
                  className="hover:bg-surface-container-highest px-4 py-2.5 w-full text-left text-on-surface text-sm transition-colors"
                >
                  {a.strArea}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Ingredient Search */}
        <form onSubmit={handleIngredientSubmit} className={`flex items-center px-4 py-2 border rounded-full transition-all duration-200 ${
          activeFilters.ingredient 
            ? "bg-primary/10 border-primary shadow-inner" 
            : "bg-surface-container-low border-outline-variant/15"
        }`}>
          <Leaf size={14} className={`mr-2 ${activeFilters.ingredient ? "text-primary" : "text-outline"}`} />
          <input
            className="bg-transparent border-none outline-none focus:ring-0 w-36 font-sans text-sm"
            placeholder={activeFilters.ingredient ? activeFilters.ingredient : "Main ingredient…"}
            type="text"
            value={ingredientSearch}
            onChange={(e) => setIngredientSearch(e.target.value)}
            list="ingredient-suggestions"
          />
          {activeFilters.ingredient && (
            <span 
              className="ml-1 cursor-pointer opacity-50 hover:opacity-100 transition-opacity text-primary hover:text-red-500 font-bold" 
              onClick={() => setFilter("ingredient", null)}
            >✕</span>
          )}
          <datalist id="ingredient-suggestions">
            {ingredientsList.map((ing) => (
              <option key={ing.idIngredient} value={ing.strIngredient} />
            ))}
          </datalist>
        </form>
      </div>

      {/* ── A-Z Letter Index ─────────────────────────────── */}
      <div className="flex flex-wrap gap-1">
        {ALPHABET.map((letter) => (
          <button
            key={letter}
            onClick={() => searchByLetter(letter)}
            className={`w-9 h-9 rounded-xl text-xs font-sans font-black tracking-wider transition-all duration-200 ${
              activeFilters.letter === letter
                ? "bg-primary text-on-primary shadow-md scale-110"
                : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-highest hover:text-primary"
            }`}
          >
            {letter}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
