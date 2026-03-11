import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId },
    include: {
      recipe: {
        include: { author: { select: { id: true, name: true } } },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(
    favorites.map((f) => ({
      ...f,
      recipe: {
        ...f.recipe,
        ingredients: JSON.parse(f.recipe.ingredients),
      },
    }))
  );
}

export async function POST(request: NextRequest) {
  try {
    const { userId, recipeId } = await request.json();

    if (!userId || !recipeId) {
      return NextResponse.json(
        { error: "userId and recipeId are required" },
        { status: 400 }
      );
    }

    const favorite = await prisma.favorite.create({
      data: { userId, recipeId },
    });

    return NextResponse.json(favorite, { status: 201 });
  } catch (error: unknown) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      (error as { code: string }).code === "P2002"
    ) {
      return NextResponse.json(
        { error: "Recipe already in favorites" },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: "Failed to add favorite" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { userId, recipeId } = await request.json();

    if (!userId || !recipeId) {
      return NextResponse.json(
        { error: "userId and recipeId are required" },
        { status: 400 }
      );
    }

    await prisma.favorite.delete({
      where: { userId_recipeId: { userId, recipeId } },
    });

    return NextResponse.json({ message: "Favorite removed" });
  } catch (error) {
    return NextResponse.json({ error: "Favorite not found" }, { status: 404 });
  }
}
