import RecipeCard from "@/components/RecipeCard";
import type { PaginatedRecipes } from "@/lib/types";
import { redirect } from "next/navigation";

async function getRecipes(query?: string): Promise<PaginatedRecipes> {
  const url = new URL("http://localhost:3000/api/recipes");
  if (query) url.searchParams.set("q", query);
  url.searchParams.set("limit", "12");

  const res = await fetch(url.toString(), { cache: "no-store" });
  return res.json();
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const data = await getRecipes(q);

  async function handleSearch(formData: FormData) {
    "use server";
    const query = formData.get("q") as string;
    redirect(query ? `/?q=${encodeURIComponent(query)}` : "/");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Discover Recipes
        </h1>
        <p className="text-gray-500 mb-6">Find your next favorite meal</p>
        <div className="flex justify-center">
          <form action={handleSearch} className="flex gap-2 w-full max-w-xl">
            <input
              type="text"
              name="q"
              defaultValue={q || ""}
              placeholder="Search recipes..."
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-gray-900 bg-white"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium"
            >
              Search
            </button>
          </form>
        </div>
        {q && (
          <p className="text-sm text-gray-400 mt-3">
            {data.pagination.total} result{data.pagination.total !== 1 ? "s" : ""} for &quot;{q}&quot;
          </p>
        )}
      </div>

      {data.recipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">🍳</p>
          <p className="text-lg">No recipes found. Try a different search!</p>
        </div>
      )}
    </div>
  );
}
