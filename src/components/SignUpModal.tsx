"use client"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import { SignUp } from "@clerk/nextjs"

export function SignUpModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" variant="outline" className="min-w-32">
          Sign Up
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Create Your Account</DialogTitle>
        <SignUp 
          redirectUrl="/dashboard"
          forceRedirectUrl="/dashboard"
        />
      </DialogContent>
    </Dialog>
  )
}
