import RecipeCard from "@/components/RecipeCard";
import Link from "next/link";
import type { Favorite } from "@/lib/types";

const DEMO_USER_ID = "demo-user";

async function getFavorites(): Promise<Favorite[]> {
  const res = await fetch(
    `http://localhost:3000/api/favorites?userId=${DEMO_USER_ID}`,
    { cache: "no-store" }
  );
  return res.json();
}

export default async function FavoritesPage() {
  const favorites = await getFavorites();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Favorites</h1>
      <p className="text-gray-500 mb-8">Recipes you&apos;ve saved for later</p>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((fav) => (
            <RecipeCard key={fav.id} recipe={fav.recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">💛</p>
          <p className="text-lg mb-4">No favorites yet</p>
          <Link
            href="/"
            className="text-orange-500 hover:text-orange-600 font-medium"
          >
            Browse recipes →
          </Link>
        </div>
      )}
    </div>
  );
}
