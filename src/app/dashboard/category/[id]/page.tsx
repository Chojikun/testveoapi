import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { db } from "@/db/db";
import { videoCategoryTable, videoThumbnailTable } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import ThumbnailImage from "@/components/ThumbnailImage";

interface CategoryPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const user = await currentUser();
  
  if (!user) {
    return (
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    );
  }

  const resolvedParams = await params;
  const categoryId = parseInt(resolvedParams.id);
  
  if (isNaN(categoryId)) {
    notFound();
  }

  // Fetch the category details
  const category = await db
    .select()
    .from(videoCategoryTable)
    .where(
      and(
        eq(videoCategoryTable.id, categoryId),
        eq(videoCategoryTable.userId, user.id)
      )
    )
    .limit(1);

  if (category.length === 0) {
    notFound();
  }

  // Fetch all thumbnails for this category
  const thumbnails = await db
    .select()
    .from(videoThumbnailTable)
    .where(
      and(
        eq(videoThumbnailTable.videoCategoryId, categoryId),
        eq(videoThumbnailTable.userId, user.id)
      )
    )
    .orderBy(videoThumbnailTable.createdAt);

  const categoryData = category[0];

  return (
    <SignedIn>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto p-6">
          {/* Header with back button */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <Link href="/dashboard">
                <Button variant="outline" size="sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mr-2 h-4 w-4"
                  >
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                  Back to Dashboard
                </Button>
              </Link>
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-foreground mb-2">
              {categoryData.name}
            </h1>
            
            {categoryData.description && (
              <p className="text-muted-foreground text-lg mb-2">
                {categoryData.description}
              </p>
            )}
            
            <p className="text-sm text-muted-foreground">
              {thumbnails.length} thumbnail{thumbnails.length !== 1 ? 's' : ''} in this category
            </p>
          </div>

          {/* Thumbnails Grid */}
          {thumbnails.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {thumbnails.map((thumbnail) => (
                <Card key={thumbnail.id} className="group overflow-hidden">
                  <CardHeader className="p-0">
                    <div className="relative aspect-video bg-muted rounded-t-lg overflow-hidden">
                      <ThumbnailImage
                        src={thumbnail.thumbnailUrl}
                        alt={thumbnail.title}
                        title={thumbnail.title}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <CardTitle className="text-sm font-medium line-clamp-2 mb-2">
                      {thumbnail.title}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">
                      Created {new Date(thumbnail.createdAt).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-12 w-12 text-muted-foreground"
                >
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <path d="M9 9h6v6H9z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">No thumbnails yet</h3>
              <p className="text-muted-foreground mb-4">
                This category doesn't have any video thumbnails yet
              </p>
            </div>
          )}
        </div>
      </div>
    </SignedIn>
  );
}
