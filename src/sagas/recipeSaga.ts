import { call, put, takeLatest, all } from "redux-saga/effects";
import {
  searchRecipesApi,
  fetchRecipeByIdApi,
  fetchRandomMealApi,
  fetchCategoriesApi,
  fetchAreasApi,
  fetchIngredientsListApi,
  filterByCategoryApi,
  filterByAreaApi,
  filterByIngredientApi,
  fetchMealsByFirstLetterApi,
} from "../api";
import {
  FETCH_RECIPES_REQUEST,
  FETCH_RECIPE_BY_ID_REQUEST,
  FETCH_TAXONOMY_REQUEST,
  FILTER_MEALS_REQUEST,
  FETCH_RANDOM_MEAL_REQUEST,
  FETCH_BY_LETTER_REQUEST,
  fetchRecipesSuccess,
  fetchRecipesFailure,
  fetchRecipeByIdSuccess,
  fetchRecipeByIdFailure,
  fetchTaxonomySuccess,
  fetchTaxonomyFailure,
  filterMealsSuccess,
  filterMealsFailure,
  fetchRandomMealSuccess,
  fetchRandomMealFailure,
  type FetchRecipesRequestAction,
  type FetchRecipeByIdRequestAction,
  type FilterMealsRequestAction,
  type FetchByLetterRequestAction,
} from "../actions";
import type { Recipe, RecipesApiResponse, MealCategory, AreaItem, IngredientItem } from "../types";

// ── Search ──────────────────────────────────────────────

function* searchRecipesSaga(action: FetchRecipesRequestAction) {
  try {
    const data: RecipesApiResponse = yield call(searchRecipesApi, action.payload);
    yield put(fetchRecipesSuccess(data.recipes, data.total));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch recipes";
    yield put(fetchRecipesFailure(message));
  }
}

// ── Detail ──────────────────────────────────────────────

function* fetchRecipeByIdSaga(action: FetchRecipeByIdRequestAction) {
  try {
    const recipe: Recipe = yield call(fetchRecipeByIdApi, action.payload);
    yield put(fetchRecipeByIdSuccess(recipe));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch recipe";
    yield put(fetchRecipeByIdFailure(message));
  }
}

// ── Taxonomy ────────────────────────────────────────────

function* fetchTaxonomySaga() {
  try {
    const [categories, areas, ingredientsList]: [MealCategory[], AreaItem[], IngredientItem[]] =
      yield all([
        call(fetchCategoriesApi),
        call(fetchAreasApi),
        call(fetchIngredientsListApi),
      ]);
    yield put(fetchTaxonomySuccess(categories, areas, ingredientsList));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to load taxonomy";
    yield put(fetchTaxonomyFailure(message));
  }
}

// ── Filter ──────────────────────────────────────────────

function* filterMealsSaga(action: FilterMealsRequestAction) {
  try {
    const { category, area, ingredient } = action.payload;
    const calls = [];

    if (category) calls.push(call(filterByCategoryApi, category));
    if (area) calls.push(call(filterByAreaApi, area));
    if (ingredient) calls.push(call(filterByIngredientApi, ingredient));

    if (calls.length === 0) {
      yield put(filterMealsSuccess([], 0, action.payload));
      return;
    }

    const results: RecipesApiResponse[] = yield all(calls);

    // Initial base is the results from the first fetch
    let intersectedRecipes = results[0].recipes;

    // Intersect with the remaining result sets
    for (let i = 1; i < results.length; i++) {
        const setIds = new Set(results[i].recipes.map(r => r.id));
        intersectedRecipes = intersectedRecipes.filter(r => setIds.has(r.id));
    }

    yield put(filterMealsSuccess(intersectedRecipes, intersectedRecipes.length, action.payload));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to filter meals";
    yield put(filterMealsFailure(message));
  }
}

// ── Random ──────────────────────────────────────────────

function* fetchRandomMealSaga() {
  try {
    const recipe: Recipe = yield call(fetchRandomMealApi);
    yield put(fetchRandomMealSuccess(recipe));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch random meal";
    yield put(fetchRandomMealFailure(message));
  }
}

// ── First Letter ────────────────────────────────────────

function* fetchByLetterSaga(action: FetchByLetterRequestAction) {
  try {
    const data: RecipesApiResponse = yield call(fetchMealsByFirstLetterApi, action.payload);
    yield put(fetchRecipesSuccess(data.recipes, data.total));
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch by letter";
    yield put(fetchRecipesFailure(message));
  }
}

// ── Watcher ─────────────────────────────────────────────

export default function* watchRecipes() {
  yield takeLatest(FETCH_RECIPES_REQUEST, searchRecipesSaga);
  yield takeLatest(FETCH_RECIPE_BY_ID_REQUEST, fetchRecipeByIdSaga);
  yield takeLatest(FETCH_TAXONOMY_REQUEST, fetchTaxonomySaga);
  yield takeLatest(FILTER_MEALS_REQUEST, filterMealsSaga);
  yield takeLatest(FETCH_RANDOM_MEAL_REQUEST, fetchRandomMealSaga);
  yield takeLatest(FETCH_BY_LETTER_REQUEST, fetchByLetterSaga);
}
