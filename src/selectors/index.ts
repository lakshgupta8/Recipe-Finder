import { createSelector } from "reselect";
import type { RootState } from "../types";

const selectRecipeSlice = (state: RootState) => state.recipes;

export const selectRecipes = createSelector(
  selectRecipeSlice,
  (slice) => slice.recipes,
);

export const selectRecipesLoading = createSelector(
  selectRecipeSlice,
  (slice) => slice.loading,
);

export const selectRecipesError = createSelector(
  selectRecipeSlice,
  (slice) => slice.error,
);

export const selectSearchQuery = createSelector(
  selectRecipeSlice,
  (slice) => slice.searchQuery,
);

export const selectTotal = createSelector(
  selectRecipeSlice,
  (slice) => slice.total,
);

export const selectSelectedRecipe = createSelector(
  selectRecipeSlice,
  (slice) => slice.selectedRecipe,
);

export const selectSelectedLoading = createSelector(
  selectRecipeSlice,
  (slice) => slice.selectedLoading,
);

// ── Taxonomy selectors ─────────────────────────────────

export const selectCategories = createSelector(
  selectRecipeSlice,
  (slice) => slice.categories,
);

export const selectAreas = createSelector(
  selectRecipeSlice,
  (slice) => slice.areas,
);

export const selectIngredientsList = createSelector(
  selectRecipeSlice,
  (slice) => slice.ingredientsList,
);

export const selectTaxonomyLoading = createSelector(
  selectRecipeSlice,
  (slice) => slice.taxonomyLoading,
);

export const selectActiveFilters = createSelector(
  selectRecipeSlice,
  (slice) => slice.activeFilters,
);
