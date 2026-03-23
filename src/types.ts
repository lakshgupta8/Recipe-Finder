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
}

export interface RecipesApiResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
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
}

export interface RootState {
  recipes: RecipeState;
}
