import type { Recipe, MealCategory, AreaItem, IngredientItem } from "../types";

// ── Action Type Constants ──────────────────────────────────────

export const FETCH_RECIPES_REQUEST = "FETCH_RECIPES_REQUEST" as const;
export const FETCH_RECIPES_SUCCESS = "FETCH_RECIPES_SUCCESS" as const;
export const FETCH_RECIPES_FAILURE = "FETCH_RECIPES_FAILURE" as const;
export const FETCH_RECIPE_BY_ID_REQUEST = "FETCH_RECIPE_BY_ID_REQUEST" as const;
export const FETCH_RECIPE_BY_ID_SUCCESS = "FETCH_RECIPE_BY_ID_SUCCESS" as const;
export const FETCH_RECIPE_BY_ID_FAILURE = "FETCH_RECIPE_BY_ID_FAILURE" as const;
export const CLEAR_RECIPES = "CLEAR_RECIPES" as const;

// Taxonomy
export const FETCH_TAXONOMY_REQUEST = "FETCH_TAXONOMY_REQUEST" as const;
export const FETCH_TAXONOMY_SUCCESS = "FETCH_TAXONOMY_SUCCESS" as const;
export const FETCH_TAXONOMY_FAILURE = "FETCH_TAXONOMY_FAILURE" as const;

// Filter / browse
export const FILTER_MEALS_REQUEST = "FILTER_MEALS_REQUEST" as const;
export const FILTER_MEALS_SUCCESS = "FILTER_MEALS_SUCCESS" as const;
export const FILTER_MEALS_FAILURE = "FILTER_MEALS_FAILURE" as const;

// Random
export const FETCH_RANDOM_MEAL_REQUEST = "FETCH_RANDOM_MEAL_REQUEST" as const;
export const FETCH_RANDOM_MEAL_SUCCESS = "FETCH_RANDOM_MEAL_SUCCESS" as const;
export const FETCH_RANDOM_MEAL_FAILURE = "FETCH_RANDOM_MEAL_FAILURE" as const;

// First letter
export const FETCH_BY_LETTER_REQUEST = "FETCH_BY_LETTER_REQUEST" as const;

// ── Action Interfaces ──────────────────────────────────────────

export interface FetchRecipesRequestAction {
  type: typeof FETCH_RECIPES_REQUEST;
  payload: string;
}
export interface FetchRecipesSuccessAction {
  type: typeof FETCH_RECIPES_SUCCESS;
  payload: { recipes: Recipe[]; total: number };
}
export interface FetchRecipesFailureAction {
  type: typeof FETCH_RECIPES_FAILURE;
  payload: string;
}
export interface FetchRecipeByIdRequestAction {
  type: typeof FETCH_RECIPE_BY_ID_REQUEST;
  payload: number;
}
export interface FetchRecipeByIdSuccessAction {
  type: typeof FETCH_RECIPE_BY_ID_SUCCESS;
  payload: Recipe;
}
export interface FetchRecipeByIdFailureAction {
  type: typeof FETCH_RECIPE_BY_ID_FAILURE;
  payload: string;
}
export interface ClearRecipesAction {
  type: typeof CLEAR_RECIPES;
}

// Taxonomy
export interface FetchTaxonomyRequestAction {
  type: typeof FETCH_TAXONOMY_REQUEST;
}
export interface FetchTaxonomySuccessAction {
  type: typeof FETCH_TAXONOMY_SUCCESS;
  payload: {
    categories: MealCategory[];
    areas: AreaItem[];
    ingredientsList: IngredientItem[];
  };
}
export interface FetchTaxonomyFailureAction {
  type: typeof FETCH_TAXONOMY_FAILURE;
  payload: string;
}

// Filter
export interface ActiveFiltersPayload {
  category: string | null;
  area: string | null;
  ingredient: string | null;
  letter: string | null;
}

export interface FilterMealsRequestAction {
  type: typeof FILTER_MEALS_REQUEST;
  payload: ActiveFiltersPayload;
}
export interface FilterMealsSuccessAction {
  type: typeof FILTER_MEALS_SUCCESS;
  payload: { recipes: Recipe[]; total: number; filters: ActiveFiltersPayload };
}
export interface FilterMealsFailureAction {
  type: typeof FILTER_MEALS_FAILURE;
  payload: string;
}

// Random
export interface FetchRandomMealRequestAction {
  type: typeof FETCH_RANDOM_MEAL_REQUEST;
}
export interface FetchRandomMealSuccessAction {
  type: typeof FETCH_RANDOM_MEAL_SUCCESS;
  payload: Recipe;
}
export interface FetchRandomMealFailureAction {
  type: typeof FETCH_RANDOM_MEAL_FAILURE;
  payload: string;
}

// Letter
export interface FetchByLetterRequestAction {
  type: typeof FETCH_BY_LETTER_REQUEST;
  payload: string;
}

export type RecipeAction =
  | FetchRecipesRequestAction
  | FetchRecipesSuccessAction
  | FetchRecipesFailureAction
  | FetchRecipeByIdRequestAction
  | FetchRecipeByIdSuccessAction
  | FetchRecipeByIdFailureAction
  | ClearRecipesAction
  | FetchTaxonomyRequestAction
  | FetchTaxonomySuccessAction
  | FetchTaxonomyFailureAction
  | FilterMealsRequestAction
  | FilterMealsSuccessAction
  | FilterMealsFailureAction
  | FetchRandomMealRequestAction
  | FetchRandomMealSuccessAction
  | FetchRandomMealFailureAction
  | FetchByLetterRequestAction;

// ── Action Creators ────────────────────────────────────────────

export const fetchRecipesRequest = (query: string): FetchRecipesRequestAction => ({
  type: FETCH_RECIPES_REQUEST,
  payload: query,
});
export const fetchRecipesSuccess = (recipes: Recipe[], total: number): FetchRecipesSuccessAction => ({
  type: FETCH_RECIPES_SUCCESS,
  payload: { recipes, total },
});
export const fetchRecipesFailure = (error: string): FetchRecipesFailureAction => ({
  type: FETCH_RECIPES_FAILURE,
  payload: error,
});
export const fetchRecipeByIdRequest = (id: number): FetchRecipeByIdRequestAction => ({
  type: FETCH_RECIPE_BY_ID_REQUEST,
  payload: id,
});
export const fetchRecipeByIdSuccess = (recipe: Recipe): FetchRecipeByIdSuccessAction => ({
  type: FETCH_RECIPE_BY_ID_SUCCESS,
  payload: recipe,
});
export const fetchRecipeByIdFailure = (error: string): FetchRecipeByIdFailureAction => ({
  type: FETCH_RECIPE_BY_ID_FAILURE,
  payload: error,
});
export const clearRecipes = (): ClearRecipesAction => ({
  type: CLEAR_RECIPES,
});

// Taxonomy
export const fetchTaxonomyRequest = (): FetchTaxonomyRequestAction => ({
  type: FETCH_TAXONOMY_REQUEST,
});
export const fetchTaxonomySuccess = (
  categories: MealCategory[],
  areas: AreaItem[],
  ingredientsList: IngredientItem[],
): FetchTaxonomySuccessAction => ({
  type: FETCH_TAXONOMY_SUCCESS,
  payload: { categories, areas, ingredientsList },
});
export const fetchTaxonomyFailure = (error: string): FetchTaxonomyFailureAction => ({
  type: FETCH_TAXONOMY_FAILURE,
  payload: error,
});

// Filter
export const filterMealsRequest = (
  filters: ActiveFiltersPayload,
): FilterMealsRequestAction => ({
  type: FILTER_MEALS_REQUEST,
  payload: filters,
});
export const filterMealsSuccess = (
  recipes: Recipe[],
  total: number,
  filters: ActiveFiltersPayload,
): FilterMealsSuccessAction => ({
  type: FILTER_MEALS_SUCCESS,
  payload: { recipes, total, filters },
});
export const filterMealsFailure = (error: string): FilterMealsFailureAction => ({
  type: FILTER_MEALS_FAILURE,
  payload: error,
});

// Random
export const fetchRandomMealRequest = (): FetchRandomMealRequestAction => ({
  type: FETCH_RANDOM_MEAL_REQUEST,
});
export const fetchRandomMealSuccess = (recipe: Recipe): FetchRandomMealSuccessAction => ({
  type: FETCH_RANDOM_MEAL_SUCCESS,
  payload: recipe,
});
export const fetchRandomMealFailure = (error: string): FetchRandomMealFailureAction => ({
  type: FETCH_RANDOM_MEAL_FAILURE,
  payload: error,
});

// Letter
export const fetchByLetterRequest = (letter: string): FetchByLetterRequestAction => ({
  type: FETCH_BY_LETTER_REQUEST,
  payload: letter,
});
