"use client"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import { SignIn } from "@clerk/nextjs"

export function SignInModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" className="min-w-32">
          Sign In
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Sign In to Your Account</DialogTitle>
        <SignIn 
          redirectUrl="/dashboard"
          forceRedirectUrl="/dashboard"
        />
      </DialogContent>
    </Dialog>
  )
}
