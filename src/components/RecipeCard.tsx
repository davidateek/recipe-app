import Link from "next/link";
import type { Recipe } from "@/lib/types";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const totalTime =
    recipe.prepTime || recipe.cookTime
      ? `${(recipe.prepTime || 0) + (recipe.cookTime || 0)} min`
      : null;

  return (
    <Link href={`/recipes/${recipe.id}`}>
      <div className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
        <div className="h-48 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
          <span className="text-6xl">🍽️</span>
        </div>
        <div className="p-5">
          <h3 className="font-semibold text-lg text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-1">
            {recipe.title}
          </h3>
          {recipe.description && (
            <p className="text-gray-500 text-sm mt-1 line-clamp-2">
              {recipe.description}
            </p>
          )}
          <div className="flex items-center gap-3 mt-3 text-sm text-gray-400">
            {totalTime && <span>⏱ {totalTime}</span>}
            {recipe.servings && <span>🍴 {recipe.servings} servings</span>}
          </div>
          <p className="text-xs text-gray-400 mt-2">
            by {recipe.author.name}
          </p>
        </div>
      </div>
    </Link>
  );
}
