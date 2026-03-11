import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const recipe = await prisma.recipe.findUnique({
    where: { id },
    include: {
      author: { select: { id: true, name: true } },
      favorites: { select: { userId: true } },
    },
  });

  if (!recipe) {
    return NextResponse.json({ error: "Recipe not found" }, { status: 404 });
  }

  return NextResponse.json({
    ...recipe,
    ingredients: JSON.parse(recipe.ingredients),
    favoriteCount: recipe.favorites.length,
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const body = await request.json();
    const { title, description, ingredients, instructions, imageUrl, prepTime, cookTime, servings } = body;

    const recipe = await prisma.recipe.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(ingredients && {
          ingredients: Array.isArray(ingredients) ? JSON.stringify(ingredients) : ingredients,
        }),
        ...(instructions && { instructions }),
        ...(imageUrl !== undefined && { imageUrl }),
        ...(prepTime !== undefined && { prepTime }),
        ...(cookTime !== undefined && { cookTime }),
        ...(servings !== undefined && { servings }),
      },
      include: { author: { select: { id: true, name: true } } },
    });

    return NextResponse.json({
      ...recipe,
      ingredients: JSON.parse(recipe.ingredients),
    });
  } catch (error) {
    return NextResponse.json({ error: "Recipe not found or update failed" }, { status: 404 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    await prisma.recipe.delete({ where: { id } });
    return NextResponse.json({ message: "Recipe deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Recipe not found" }, { status: 404 });
  }
}
