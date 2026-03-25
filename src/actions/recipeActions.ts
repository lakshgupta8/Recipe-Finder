import type { Recipe } from "../types";

// ── Action Type Constants ──────────────────────────────────────

export const FETCH_RECIPES_REQUEST = "FETCH_RECIPES_REQUEST" as const;
export const FETCH_RECIPES_SUCCESS = "FETCH_RECIPES_SUCCESS" as const;
export const FETCH_RECIPES_FAILURE = "FETCH_RECIPES_FAILURE" as const;
export const FETCH_RECIPE_BY_ID_REQUEST = "FETCH_RECIPE_BY_ID_REQUEST" as const;
export const FETCH_RECIPE_BY_ID_SUCCESS = "FETCH_RECIPE_BY_ID_SUCCESS" as const;
export const FETCH_RECIPE_BY_ID_FAILURE = "FETCH_RECIPE_BY_ID_FAILURE" as const;
export const CLEAR_RECIPES = "CLEAR_RECIPES" as const;

// ── Action Interfaces ──────────────────────────────────────────

export interface FetchRecipesRequestAction {
  type: typeof FETCH_RECIPES_REQUEST;
  payload: string; // search query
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

export type RecipeAction =
  | FetchRecipesRequestAction
  | FetchRecipesSuccessAction
  | FetchRecipesFailureAction
  | FetchRecipeByIdRequestAction
  | FetchRecipeByIdSuccessAction
  | FetchRecipeByIdFailureAction
  | ClearRecipesAction;

// ── Action Creators ────────────────────────────────────────────

export const fetchRecipesRequest = (
  query: string,
): FetchRecipesRequestAction => ({
  type: FETCH_RECIPES_REQUEST,
  payload: query,
});

export const fetchRecipesSuccess = (
  recipes: Recipe[],
  total: number,
): FetchRecipesSuccessAction => ({
  type: FETCH_RECIPES_SUCCESS,
  payload: { recipes, total },
});

export const fetchRecipesFailure = (
  error: string,
): FetchRecipesFailureAction => ({
  type: FETCH_RECIPES_FAILURE,
  payload: error,
});

export const fetchRecipeByIdRequest = (
  id: number,
): FetchRecipeByIdRequestAction => ({
  type: FETCH_RECIPE_BY_ID_REQUEST,
  payload: id,
});

export const fetchRecipeByIdSuccess = (
  recipe: Recipe,
): FetchRecipeByIdSuccessAction => ({
  type: FETCH_RECIPE_BY_ID_SUCCESS,
  payload: recipe,
});

export const fetchRecipeByIdFailure = (
  error: string,
): FetchRecipeByIdFailureAction => ({
  type: FETCH_RECIPE_BY_ID_FAILURE,
  payload: error,
});

export const clearRecipes = (): ClearRecipesAction => ({
  type: CLEAR_RECIPES,
});
