import { useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { Dispatch } from "redux";
import {
  selectRecipes,
  selectRecipesLoading,
  selectRecipesError,
  selectSearchQuery,
  selectTotal,
  selectSelectedRecipe,
  selectSelectedLoading,
  selectCategories,
  selectAreas,
  selectIngredientsList,
  selectTaxonomyLoading,
  selectActiveFilters,
} from "../selectors";
import {
  fetchRecipesRequest,
  fetchRecipeByIdRequest,
  clearRecipes,
  fetchTaxonomyRequest,
  filterMealsRequest,
  fetchRandomMealRequest,
  fetchByLetterRequest,
} from "../actions";
import type { RecipeAction } from "../actions";

export function useRecipes() {
  const dispatch = useDispatch<Dispatch<RecipeAction>>();
  const recipes = useSelector(selectRecipes);
  const loading = useSelector(selectRecipesLoading);
  const error = useSelector(selectRecipesError);
  const searchQuery = useSelector(selectSearchQuery);
  const total = useSelector(selectTotal);

  const search = useCallback(
    (query: string) => dispatch(fetchRecipesRequest(query)),
    [dispatch],
  );

  const clear = useCallback(() => dispatch(clearRecipes()), [dispatch]);

  return { recipes, loading, error, searchQuery, total, search, clear };
}

export function useRecipeDetail() {
  const dispatch = useDispatch<Dispatch<RecipeAction>>();
  const recipe = useSelector(selectSelectedRecipe);
  const loading = useSelector(selectSelectedLoading);
  const error = useSelector(selectRecipesError);

  const fetchById = useCallback(
    (id: number) => dispatch(fetchRecipeByIdRequest(id)),
    [dispatch],
  );

  return { recipe, loading, error, fetchById };
}

export function useTaxonomy() {
  const dispatch = useDispatch<Dispatch<RecipeAction>>();
  const categories = useSelector(selectCategories);
  const areas = useSelector(selectAreas);
  const ingredientsList = useSelector(selectIngredientsList);
  const loading = useSelector(selectTaxonomyLoading);

  const loadTaxonomy = useCallback(
    () => dispatch(fetchTaxonomyRequest()),
    [dispatch],
  );

  return { categories, areas, ingredientsList, loading, loadTaxonomy };
}

export function useFilters() {
  const dispatch = useDispatch<Dispatch<RecipeAction>>();
  const activeFilters = useSelector(selectActiveFilters);

  const setFilter = useCallback(
    (filterType: "category" | "area" | "ingredient", value: string | null) => {
      dispatch(
        filterMealsRequest({
          ...activeFilters,
          [filterType]: value,
          letter: null,
        }),
      );
    },
    [dispatch, activeFilters],
  );

  const searchByLetter = useCallback(
    (letter: string) => dispatch(fetchByLetterRequest(letter)),
    [dispatch],
  );

  return { activeFilters, setFilter, searchByLetter };
}

export function useRandomMeal() {
  const dispatch = useDispatch<Dispatch<RecipeAction>>();
  const recipe = useSelector(selectSelectedRecipe);
  const loading = useSelector(selectSelectedLoading);

  const fetchRandom = useCallback(
    () => dispatch(fetchRandomMealRequest()),
    [dispatch],
  );

  return { recipe, loading, fetchRandom };
}
