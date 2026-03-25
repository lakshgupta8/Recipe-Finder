// ── Domain Models ──────────────────────────────────────────────

export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
  /** Raw ingredient names (no measures) for thumbnail URLs */
  ingredientNames: string[];
  /** Measures matching ingredientNames by index */
  ingredientMeasures: string[];
  /** YouTube tutorial link from TheMealDB */
  youtubeUrl: string;
  /** Source link from TheMealDB */
  sourceUrl: string;
}

export interface RecipesApiResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}

// ── TheMealDB Taxonomy ─────────────────────────────────────────

export interface MealCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface AreaItem {
  strArea: string;
}

export interface IngredientItem {
  idIngredient: string;
  strIngredient: string;
  strDescription: string | null;
  strType: string | null;
}

// ── State Slices ───────────────────────────────────────────────

export interface RecipeState {
  loading: boolean;
  error: string | null;
  recipes: Recipe[];
  selectedRecipe: Recipe | null;
  selectedLoading: boolean;
  searchQuery: string;
  total: number;

  // Taxonomy
  categories: MealCategory[];
  areas: AreaItem[];
  ingredientsList: IngredientItem[];
  taxonomyLoading: boolean;

  // Active filters
  activeFilters: {
    category: string | null;
    area: string | null;
    ingredient: string | null;
    letter: string | null;
  };
}

export interface RootState {
  recipes: RecipeState;
}
