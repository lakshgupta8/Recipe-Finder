import axios from "axios";
import type {
  Recipe,
  RecipesApiResponse,
  MealCategory,
  AreaItem,
  IngredientItem,
} from "./types";

const api = axios.create({
  baseURL: "https://www.themealdb.com/api/json/v1/1",
});

// ── Helpers ────────────────────────────────────────────────────

/* eslint-disable @typescript-eslint/no-explicit-any */
function mapMealToRecipe(meal: any): Recipe {
  // Parse strIngredient1…20 + strMeasure1…20
  const ingredientNames: string[] = [];
  const ingredientMeasures: string[] = [];
  const ingredients: string[] = [];

  for (let i = 1; i <= 20; i++) {
    const name: string = (meal[`strIngredient${i}`] ?? "").trim();
    const measure: string = (meal[`strMeasure${i}`] ?? "").trim();
    if (name) {
      ingredientNames.push(name);
      ingredientMeasures.push(measure);
      ingredients.push(measure ? `${measure} ${name}` : name);
    }
  }

  // Parse instructions into steps
  const rawInstructions: string = meal.strInstructions ?? "";
  const instructions = rawInstructions
    .split(/\r?\n/)
    .map((s: string) => s.trim())
    .filter((s: string) => s.length > 0);

  // Parse tags
  const tags = meal.strTags
    ? meal.strTags.split(",").map((t: string) => t.trim())
    : [];

  return {
    id: Number(meal.idMeal),
    name: meal.strMeal ?? "Unknown",
    ingredients,
    instructions,
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: "Medium",
    cuisine: meal.strArea ?? "International",
    caloriesPerServing: 350,
    tags,
    userId: 0,
    image: meal.strMealThumb ?? "",
    rating: 4.8,
    reviewCount: 120,
    mealType: meal.strCategory ? [meal.strCategory] : [],
    ingredientNames,
    ingredientMeasures,
    youtubeUrl: meal.strYoutube ?? "",
    sourceUrl: meal.strSource ?? "",
  };
}

/** Map a "filter" result (no ingredients/instructions) into a preview Recipe */
function mapFilterResultToRecipe(item: any): Recipe {
  return {
    id: Number(item.idMeal),
    name: item.strMeal ?? "Unknown",
    ingredients: [],
    instructions: [],
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: "Medium",
    cuisine: "",
    caloriesPerServing: 350,
    tags: [],
    userId: 0,
    image: item.strMealThumb ?? "",
    rating: 4.8,
    reviewCount: 120,
    mealType: [],
    ingredientNames: [],
    ingredientMeasures: [],
    youtubeUrl: "",
    sourceUrl: "",
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

function wrapResponse(recipes: Recipe[]): RecipesApiResponse {
  return { recipes, total: recipes.length, skip: 0, limit: recipes.length };
}

// ── Public API Functions ───────────────────────────────────────

/** Search meals by name (empty string returns a default set) */
export async function searchRecipesApi(
  query: string,
): Promise<RecipesApiResponse> {
  const { data } = await api.get("/search.php", { params: { s: query } });
  const meals = data.meals ?? [];
  return wrapResponse(meals.map(mapMealToRecipe));
}

/** Alias: fetch "all" = search with empty string */
export async function fetchAllRecipesApi(): Promise<RecipesApiResponse> {
  return searchRecipesApi("");
}

/** Lookup full meal details by id */
export async function fetchRecipeByIdApi(id: number): Promise<Recipe> {
  const { data } = await api.get("/lookup.php", { params: { i: id } });
  const meals = data.meals ?? [];
  if (meals.length === 0) throw new Error("Meal not found");
  return mapMealToRecipe(meals[0]);
}

/** List meals by first letter */
export async function fetchMealsByFirstLetterApi(
  letter: string,
): Promise<RecipesApiResponse> {
  const { data } = await api.get("/search.php", { params: { f: letter } });
  const meals = data.meals ?? [];
  return wrapResponse(meals.map(mapMealToRecipe));
}

/** Random single meal */
export async function fetchRandomMealApi(): Promise<Recipe> {
  const { data } = await api.get("/random.php");
  return mapMealToRecipe(data.meals[0]);
}

/** List all meal categories (full objects with thumbnails) */
export async function fetchCategoriesApi(): Promise<MealCategory[]> {
  const { data } = await api.get("/categories.php");
  return data.categories ?? [];
}

/** List all areas */
export async function fetchAreasApi(): Promise<AreaItem[]> {
  const { data } = await api.get("/list.php", { params: { a: "list" } });
  return data.meals ?? [];
}

/** List all ingredients */
export async function fetchIngredientsListApi(): Promise<IngredientItem[]> {
  const { data } = await api.get("/list.php", { params: { i: "list" } });
  return data.meals ?? [];
}

/** Filter by category */
export async function filterByCategoryApi(
  category: string,
): Promise<RecipesApiResponse> {
  const { data } = await api.get("/filter.php", { params: { c: category } });
  const meals = data.meals ?? [];
  return wrapResponse(meals.map(mapFilterResultToRecipe));
}

/** Filter by area */
export async function filterByAreaApi(
  area: string,
): Promise<RecipesApiResponse> {
  const { data } = await api.get("/filter.php", { params: { a: area } });
  const meals = data.meals ?? [];
  return wrapResponse(meals.map(mapFilterResultToRecipe));
}

/** Filter by main ingredient */
export async function filterByIngredientApi(
  ingredient: string,
): Promise<RecipesApiResponse> {
  const { data } = await api.get("/filter.php", {
    params: { i: ingredient },
  });
  const meals = data.meals ?? [];
  return wrapResponse(meals.map(mapFilterResultToRecipe));
}
