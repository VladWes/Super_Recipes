export type Recipe = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  ingredients: string[];
  instructions: string[];
};

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isRecipe(value: unknown): value is Recipe {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value && typeof value.id === 'number' &&
    'name' in value && typeof value.name === 'string' &&
    'image' in value && typeof value.image === 'string' &&
    'cuisine' in value && typeof value.cuisine === 'string' &&
    'prepTimeMinutes' in value && typeof value.prepTimeMinutes === 'number' &&
    'cookTimeMinutes' in value && typeof value.cookTimeMinutes === 'number' &&
    'servings' in value && typeof value.servings === 'number' &&
    'ingredients' in value && isStringArray(value.ingredients) &&
    'instructions' in value && isStringArray(value.instructions)
  );
}

function parseRecipe(value: unknown): Recipe {
  if (!isRecipe(value)) {
    throw new Error('Неожиданный формат рецепта');
  }
  return value;
}

function parseRecipes(value: unknown): Recipe[] {
  if (typeof value !== 'object' || value === null || !('recipes' in value)) {
    throw new Error('В ответе нет списка рецептов');
  }
  const items: unknown = value.recipes;
  if (!Array.isArray(items) || !items.every(isRecipe)) {
    throw new Error('Неожиданный формат рецептов');
  }
  return items;
}

export async function loadRecipes(): Promise<Recipe[]> {
  const response = await fetch('https://dummyjson.com/recipes?limit=30');

  if (!response.ok) {
    throw new Error(`Не удалось получить рецепты: HTTP ${response.status}`);
  }

  const data: unknown = await response.json();
  return parseRecipes(data);
}

export function totalMinutes(recipe: Recipe): number {
  return recipe.prepTimeMinutes + recipe.cookTimeMinutes;
}

export async function loadRecipe(id: number): Promise<Recipe> {
  const response = await fetch(`https://dummyjson.com/recipes/${id}`);
  if (!response.ok) {
    throw new Error(`Не удалось получить рецепт: HTTP ${response.status}`);
  }
  const data: unknown = await response.json();
  return parseRecipe(data);
}