import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || 10)));
  const skip = (page - 1) * limit;

  const where = q
    ? {
        OR: [
          { title: { contains: q } },
          { description: { contains: q } },
          { ingredients: { contains: q } },
        ],
      }
    : {};

  const [recipes, total] = await Promise.all([
    prisma.recipe.findMany({
      where,
      include: { author: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.recipe.count({ where }),
  ]);

  return NextResponse.json({
    recipes: recipes.map((r) => ({
      ...r,
      ingredients: JSON.parse(r.ingredients),
    })),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, ingredients, instructions, imageUrl, prepTime, cookTime, servings, authorId } = body;

    if (!title || !ingredients || !instructions || !authorId) {
      return NextResponse.json(
        { error: "Missing required fields: title, ingredients, instructions, authorId" },
        { status: 400 }
      );
    }

    const recipe = await prisma.recipe.create({
      data: {
        title,
        description,
        ingredients: Array.isArray(ingredients) ? JSON.stringify(ingredients) : ingredients,
        instructions,
        imageUrl,
        prepTime,
        cookTime,
        servings,
        authorId,
      },
      include: { author: { select: { id: true, name: true } } },
    });

    return NextResponse.json(
      { ...recipe, ingredients: JSON.parse(recipe.ingredients) },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "Failed to create recipe" }, { status: 500 });
  }
}
