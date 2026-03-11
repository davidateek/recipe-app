import FavoriteButton from "@/components/FavoriteButton";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Recipe } from "@/lib/types";

const DEMO_USER_ID = "demo-user";

async function getRecipe(id: string): Promise<Recipe & { favoriteCount: number }> {
  const res = await fetch(`http://localhost:3000/api/recipes/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) notFound();
  return res.json();
}

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = await getRecipe(id);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="text-orange-500 hover:text-orange-600 text-sm font-medium mb-6 inline-block"
      >
        ← Back to recipes
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-64 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
          <span className="text-8xl">🍽️</span>
        </div>

        <div className="p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {recipe.title}
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                by {recipe.author.name}
              </p>
            </div>
            <FavoriteButton recipeId={recipe.id} userId={DEMO_USER_ID} />
          </div>

          {recipe.description && (
            <p className="text-gray-600 mt-4">{recipe.description}</p>
          )}

          <div className="flex gap-6 mt-6 text-sm text-gray-500">
            {recipe.prepTime && (
              <div>
                <span className="block text-xs text-gray-400">Prep</span>
                <span className="font-medium">{recipe.prepTime} min</span>
              </div>
            )}
            {recipe.cookTime && (
              <div>
                <span className="block text-xs text-gray-400">Cook</span>
                <span className="font-medium">{recipe.cookTime} min</span>
              </div>
            )}
            {recipe.servings && (
              <div>
                <span className="block text-xs text-gray-400">Servings</span>
                <span className="font-medium">{recipe.servings}</span>
              </div>
            )}
            <div>
              <span className="block text-xs text-gray-400">Saves</span>
              <span className="font-medium">{recipe.favoriteCount}</span>
            </div>
          </div>

          <hr className="my-6 border-gray-100" />

          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            Ingredients
          </h2>
          <ul className="space-y-2">
            {recipe.ingredients.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-700">
                <span className="text-orange-400 mt-1">•</span>
                {item}
              </li>
            ))}
          </ul>

          <hr className="my-6 border-gray-100" />

          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            Instructions
          </h2>
          <div className="space-y-3 text-gray-700">
            {recipe.instructions.split("\n").map((step, i) => (
              <p key={i}>{step}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
