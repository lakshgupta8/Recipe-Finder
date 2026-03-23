import { createSelector } from 'reselect';
import type { RootState } from '../types';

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
