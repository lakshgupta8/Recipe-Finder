import { produce } from "immer";
import type { RecipeState } from "../types";
import {
  FETCH_RECIPES_REQUEST,
  FETCH_RECIPES_SUCCESS,
  FETCH_RECIPES_FAILURE,
  FETCH_RECIPE_BY_ID_REQUEST,
  FETCH_RECIPE_BY_ID_SUCCESS,
  FETCH_RECIPE_BY_ID_FAILURE,
  CLEAR_RECIPES,
  FETCH_TAXONOMY_REQUEST,
  FETCH_TAXONOMY_SUCCESS,
  FETCH_TAXONOMY_FAILURE,
  FILTER_MEALS_REQUEST,
  FILTER_MEALS_SUCCESS,
  FILTER_MEALS_FAILURE,
  FETCH_RANDOM_MEAL_REQUEST,
  FETCH_RANDOM_MEAL_SUCCESS,
  FETCH_RANDOM_MEAL_FAILURE,
  FETCH_BY_LETTER_REQUEST,
  type RecipeAction,
} from "../actions";

const initialState: RecipeState = {
  loading: false,
  error: null,
  recipes: [],
  selectedRecipe: null,
  selectedLoading: false,
  searchQuery: "",
  total: 0,
  categories: [],
  areas: [],
  ingredientsList: [],
  taxonomyLoading: false,
  activeFilters: { category: null, area: null, ingredient: null, letter: null },
};

const recipeReducer = (
  state: RecipeState = initialState,
  action: RecipeAction,
): RecipeState =>
  produce(state, (draft) => {
    switch (action.type) {
      // ── Search ────────────────────────────────────────
      case FETCH_RECIPES_REQUEST:
        draft.loading = true;
        draft.error = null;
        draft.searchQuery = action.payload;
        draft.activeFilters = { category: null, area: null, ingredient: null, letter: null };
        break;
      case FETCH_RECIPES_SUCCESS:
        draft.loading = false;
        draft.recipes = action.payload.recipes;
        draft.total = action.payload.total;
        break;
      case FETCH_RECIPES_FAILURE:
        draft.loading = false;
        draft.error = action.payload;
        break;

      // ── Detail ────────────────────────────────────────
      case FETCH_RECIPE_BY_ID_REQUEST:
        draft.selectedLoading = true;
        draft.selectedRecipe = null;
        draft.error = null;
        break;
      case FETCH_RECIPE_BY_ID_SUCCESS:
        draft.selectedLoading = false;
        draft.selectedRecipe = action.payload;
        break;
      case FETCH_RECIPE_BY_ID_FAILURE:
        draft.selectedLoading = false;
        draft.error = action.payload;
        break;

      // ── Clear ─────────────────────────────────────────
      case CLEAR_RECIPES:
        draft.loading = false;
        draft.error = null;
        draft.recipes = [];
        draft.searchQuery = "";
        draft.total = 0;
        draft.activeFilters = { category: null, area: null, ingredient: null, letter: null };
        break;

      // ── Taxonomy ──────────────────────────────────────
      case FETCH_TAXONOMY_REQUEST:
        draft.taxonomyLoading = true;
        break;
      case FETCH_TAXONOMY_SUCCESS:
        draft.taxonomyLoading = false;
        draft.categories = action.payload.categories;
        draft.areas = action.payload.areas;
        draft.ingredientsList = action.payload.ingredientsList;
        break;
      case FETCH_TAXONOMY_FAILURE:
        draft.taxonomyLoading = false;
        break;

      // ── Filter ────────────────────────────────────────
      case FILTER_MEALS_REQUEST:
        draft.loading = true;
        draft.error = null;
        draft.searchQuery = "";
        draft.activeFilters = action.payload;
        break;
      case FILTER_MEALS_SUCCESS:
        draft.loading = false;
        draft.recipes = action.payload.recipes;
        draft.total = action.payload.total;
        break;
      case FILTER_MEALS_FAILURE:
        draft.loading = false;
        draft.error = action.payload;
        break;

      // ── Random ────────────────────────────────────────
      case FETCH_RANDOM_MEAL_REQUEST:
        draft.selectedLoading = true;
        draft.selectedRecipe = null;
        draft.error = null;
        break;
      case FETCH_RANDOM_MEAL_SUCCESS:
        draft.selectedLoading = false;
        draft.selectedRecipe = action.payload;
        break;
      case FETCH_RANDOM_MEAL_FAILURE:
        draft.selectedLoading = false;
        draft.error = action.payload;
        break;

      // ── Letter Search (reuses search loading) ─────────
      case FETCH_BY_LETTER_REQUEST:
        draft.loading = true;
        draft.error = null;
        draft.searchQuery = "";
        draft.activeFilters = { category: null, area: null, ingredient: null, letter: action.payload };
        break;
    }
  });

export default recipeReducer;
