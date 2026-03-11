async function main() {
  const { PrismaClient } = await import("../src/generated/prisma/client.ts");
  const { PrismaBetterSqlite3 } = await import("@prisma/adapter-better-sqlite3");
  const { default: path } = await import("path");

  const adapter = new PrismaBetterSqlite3({
    url: `file:${path.join(process.cwd(), "dev.db")}`,
  });
  const prisma = new PrismaClient({ adapter });

  try {
    const user = await prisma.user.upsert({
      where: { email: "chef@example.com" },
      update: {},
      create: { email: "chef@example.com", name: "Chef Demo" },
    });

    await prisma.user.upsert({
      where: { email: "demo@example.com" },
      update: {},
      create: { id: "demo-user", email: "demo@example.com", name: "Demo User" },
    });

    const recipes = [
      {
        title: "Classic Margherita Pizza",
        description: "A simple and delicious Italian classic with fresh mozzarella and basil.",
        ingredients: JSON.stringify(["1 pizza dough ball", "1/2 cup tomato sauce", "8 oz fresh mozzarella", "Fresh basil leaves", "2 tbsp olive oil", "Salt to taste"]),
        instructions: "1. Preheat oven to 475°F.\n2. Roll out dough on a floured surface.\n3. Spread tomato sauce evenly.\n4. Tear mozzarella and distribute over sauce.\n5. Bake for 12-15 minutes until crust is golden.\n6. Top with fresh basil and drizzle with olive oil.",
        prepTime: 15, cookTime: 15, servings: 4, authorId: user.id,
      },
      {
        title: "Chicken Stir-Fry",
        description: "Quick weeknight stir-fry with vegetables and a savory sauce.",
        ingredients: JSON.stringify(["1 lb chicken breast, sliced", "2 cups mixed vegetables", "3 tbsp soy sauce", "1 tbsp sesame oil", "2 cloves garlic, minced", "1 tbsp cornstarch", "Cooked rice for serving"]),
        instructions: "1. Mix soy sauce, sesame oil, and cornstarch.\n2. Heat oil in a wok over high heat.\n3. Cook chicken until browned, about 5 minutes.\n4. Add vegetables and garlic, stir-fry 3 minutes.\n5. Pour sauce over and toss until thickened.\n6. Serve over rice.",
        prepTime: 10, cookTime: 10, servings: 3, authorId: user.id,
      },
      {
        title: "Avocado Toast",
        description: "The perfect simple breakfast with creamy avocado on crispy bread.",
        ingredients: JSON.stringify(["2 slices sourdough bread", "1 ripe avocado", "1 tbsp lemon juice", "Red pepper flakes", "Salt and pepper", "2 eggs (optional)"]),
        instructions: "1. Toast bread until golden and crispy.\n2. Mash avocado with lemon juice, salt, and pepper.\n3. Spread avocado mixture on toast.\n4. Optionally fry or poach eggs and place on top.\n5. Sprinkle with red pepper flakes.",
        prepTime: 5, cookTime: 5, servings: 2, authorId: user.id,
      },
    ];

    for (const recipe of recipes) {
      await prisma.recipe.create({ data: recipe });
    }

    console.log(`Seeded ${recipes.length} recipes for user ${user.name}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
