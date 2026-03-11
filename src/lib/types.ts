export interface Recipe {
  id: string;
  title: string;
  description: string | null;
  ingredients: string[];
  instructions: string;
  imageUrl: string | null;
  prepTime: number | null;
  cookTime: number | null;
  servings: number | null;
  authorId: string;
  author: { id: string; name: string };
  favoriteCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedRecipes {
  recipes: Recipe[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface Favorite {
  id: string;
  userId: string;
  recipeId: string;
  recipe: Recipe;
  createdAt: string;
}
