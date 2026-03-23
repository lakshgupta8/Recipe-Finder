import { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectRecipes,
  selectRecipesLoading,
  selectRecipesError,
  selectSearchQuery,
  selectTotal,
  selectSelectedRecipe,
  selectSelectedLoading,
} from '../selectors';
import {
  fetchRecipesRequest,
  fetchRecipeByIdRequest,
  clearRecipes,
} from '../actions';

export function useRecipes() {
  const dispatch = useDispatch();
  const recipes = useSelector(selectRecipes);
  const loading = useSelector(selectRecipesLoading);
  const error = useSelector(selectRecipesError);
  const searchQuery = useSelector(selectSearchQuery);
  const total = useSelector(selectTotal);

  const search = useCallback(
    (query: string) => dispatch(fetchRecipesRequest(query)),
    [dispatch],
  );

  const clear = useCallback(
    () => dispatch(clearRecipes()),
    [dispatch],
  );

  return { recipes, loading, error, searchQuery, total, search, clear };
}

export function useRecipeDetail() {
  const dispatch = useDispatch();
  const recipe = useSelector(selectSelectedRecipe);
  const loading = useSelector(selectSelectedLoading);
  const error = useSelector(selectRecipesError);

  const fetchById = useCallback(
    (id: number) => dispatch(fetchRecipeByIdRequest(id)),
    [dispatch],
  );

  return { recipe, loading, error, fetchById };
}
