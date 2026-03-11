import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🧑‍🍳</span>
          <span className="text-xl font-bold text-gray-900">RecipeApp</span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-gray-600 hover:text-orange-600 transition-colors">
            Recipes
          </Link>
          <Link href="/favorites" className="text-gray-600 hover:text-orange-600 transition-colors">
            Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
}
