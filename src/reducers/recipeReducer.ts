import { produce } from 'immer';
import type { RecipeState } from '../types';
import {
  FETCH_RECIPES_REQUEST,
  FETCH_RECIPES_SUCCESS,
  FETCH_RECIPES_FAILURE,
  FETCH_RECIPE_BY_ID_REQUEST,
  FETCH_RECIPE_BY_ID_SUCCESS,
  FETCH_RECIPE_BY_ID_FAILURE,
  CLEAR_RECIPES,
  type RecipeAction,
} from '../actions';

const initialState: RecipeState = {
  loading: false,
  error: null,
  recipes: [],
  selectedRecipe: null,
  selectedLoading: false,
  searchQuery: '',
  total: 0,
};

const recipeReducer = (
  state: RecipeState = initialState,
  action: RecipeAction,
): RecipeState =>
  produce(state, (draft) => {
    switch (action.type) {
      case FETCH_RECIPES_REQUEST:
        draft.loading = true;
        draft.error = null;
        draft.searchQuery = action.payload;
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
      case CLEAR_RECIPES:
        draft.loading = false;
        draft.error = null;
        draft.recipes = [];
        draft.searchQuery = '';
        draft.total = 0;
        break;
    }
  });

export default recipeReducer;
