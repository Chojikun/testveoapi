import { Button } from "@/components/ui/button";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";
import { SignInModal } from "@/components/SignInModal";
import { SignUpModal } from "@/components/SignUpModal";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-8">
        {/* Main Heading */}
        <h1 className="text-6xl font-bold tracking-tight text-foreground">
          Faceless Video
        </h1>
        
        {/* Subheading */}
        <p className="text-2xl text-muted-foreground">
          Viral Faceless Video platform
        </p>
        
        {/* Authentication/Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <SignedOut>
            <SignInModal />
            <SignUpModal />
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard">
              <Button size="lg" className="min-w-32">
                Go to Dashboard
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="min-w-32">
              Create Video
            </Button>
          </SignedIn>
        </div>
      </div>
    </div>
  );
}
