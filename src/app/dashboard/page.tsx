import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/db/db";
import { videoCategoryTable, videoThumbnailTable } from "@/db/schema";
import { eq, count } from "drizzle-orm";
import Link from "next/link";
import { Image, ArrowRight } from "lucide-react";

export default async function Dashboard() {
  const { userId } = await auth();
  
  if (!userId) {
    return (
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    );
  }

  // Fetch video categories with thumbnail counts for the current user
  const categoriesWithCounts = await db
    .select({
      id: videoCategoryTable.id,
      name: videoCategoryTable.name,
      description: videoCategoryTable.description,
      createdAt: videoCategoryTable.createdAt,
      thumbnailCount: count(videoThumbnailTable.id),
    })
    .from(videoCategoryTable)
    .leftJoin(
      videoThumbnailTable,
      eq(videoCategoryTable.id, videoThumbnailTable.videoCategoryId)
    )
    .where(eq(videoCategoryTable.userId, userId))
    .groupBy(
      videoCategoryTable.id,
      videoCategoryTable.name,
      videoCategoryTable.description,
      videoCategoryTable.createdAt
    )
    .orderBy(videoCategoryTable.createdAt);

  return (
    <SignedIn>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto p-6">
          {/* Dashboard Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight text-foreground mb-2">
              Video Categories Dashboard
            </h1>
            <p className="text-muted-foreground">
              Manage your video categories and thumbnails
            </p>
          </div>

          {/* Video Categories Grid */}
          {categoriesWithCounts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoriesWithCounts.map((category) => (
                <Link
                  key={category.id}
                  href={`/dashboard/category/${category.id}`}
                  className="group"
                >
                  <Card className="h-full transition-all duration-200 hover:shadow-lg hover:shadow-primary/10 group-hover:border-primary/50">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {category.name}
                        </CardTitle>
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <Image className="h-4 w-4" />
                          <span>{category.thumbnailCount}</span>
                        </div>
                      </div>
                      {category.description && (
                        <CardDescription className="line-clamp-2">
                          {category.description}
                        </CardDescription>
                      )}
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>
                          {category.thumbnailCount} thumbnail{category.thumbnailCount !== 1 ? 's' : ''}
                        </span>
                        <span>
                          Created {new Date(category.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center text-sm text-primary font-medium group-hover:text-primary/80">
                        View thumbnails
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
                <Image className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No video categories yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first video category to get started
              </p>
            </div>
          )}
        </div>
      </div>
    </SignedIn>
  );
}