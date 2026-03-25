import { call, put, takeLatest } from "redux-saga/effects";
import { searchRecipesApi, fetchRecipeByIdApi } from "../api";
import {
  FETCH_RECIPES_REQUEST,
  FETCH_RECIPE_BY_ID_REQUEST,
  fetchRecipesSuccess,
  fetchRecipesFailure,
  fetchRecipeByIdSuccess,
  fetchRecipeByIdFailure,
  type FetchRecipesRequestAction,
  type FetchRecipeByIdRequestAction,
} from "../actions";
import type { Recipe, RecipesApiResponse } from "../types";

function* searchRecipesSaga(action: FetchRecipesRequestAction) {
  try {
    const data: RecipesApiResponse = yield call(
      searchRecipesApi,
      action.payload,
    );
    yield put(fetchRecipesSuccess(data.recipes, data.total));
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch recipes";
    yield put(fetchRecipesFailure(message));
  }
}

function* fetchRecipeByIdSaga(action: FetchRecipeByIdRequestAction) {
  try {
    const recipe: Recipe = yield call(fetchRecipeByIdApi, action.payload);
    yield put(fetchRecipeByIdSuccess(recipe));
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch recipe";
    yield put(fetchRecipeByIdFailure(message));
  }
}

export default function* watchRecipes() {
  yield takeLatest(FETCH_RECIPES_REQUEST, searchRecipesSaga);
  yield takeLatest(FETCH_RECIPE_BY_ID_REQUEST, fetchRecipeByIdSaga);
}
