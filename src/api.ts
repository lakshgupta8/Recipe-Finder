import axios from "axios";
import type { Recipe, RecipesApiResponse } from "./types";

const api = axios.create({
  baseURL: "https://dummyjson.com",
});

export async function searchRecipesApi(
  query: string,
): Promise<RecipesApiResponse> {
  const { data } = await api.get<RecipesApiResponse>("/recipes/search", {
    params: { q: query },
  });
  return data;
}

export async function fetchRecipeByIdApi(id: number): Promise<Recipe> {
  const { data } = await api.get<Recipe>(`/recipes/${id}`);
  return data;
}

export async function fetchAllRecipesApi(): Promise<RecipesApiResponse> {
  const { data } = await api.get<RecipesApiResponse>("/recipes", {
    params: { limit: 30 },
  });
  return data;
}
