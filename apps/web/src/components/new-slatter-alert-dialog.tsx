import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button, buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { XIcon } from "lucide-react"
import * as React from "react"

function NewSlatterAlertDialog() {
  const [open, setOpen] = React.useState(false)

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent className="h-full max-h-[calc(var(--spacing)*100)] p-2 sm:max-w-4xl">
        <AlertDialogHeader className="sr-only">
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your account and remove your data from our
            servers.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogAction
          data-slot="dialog-close"
          className={cn(
            buttonVariants({ size: "icon", variant: "outline" }),
            "absolute right-4 top-4",
            "ring-offset-background text-foreground rounded-full border-none disabled:pointer-events-none",
            "opacity-70 transition-opacity hover:opacity-100",
            "focus:ring-ring focus:outline-hidden focus:ring-2 focus:ring-offset-2",
            "[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
            "data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          )}
        >
          <XIcon />
          <span className="sr-only">Close</span>
        </AlertDialogAction>

        <div className="flex w-full flex-1">
          <picture className="h-full">
            <img
              src="/background-card-newslatter.png"
              alt="Newslatter Background Card"
              width={354}
              height={380}
              className="h-full"
            />
          </picture>

          <div className="flex flex-col items-center justify-center gap-10 px-6">
            <div className="flex flex-col items-center justify-center gap-5 text-center">
              <div className="text-5xl font-semibold">Subtribe to Our Newsletter</div>
              <div className="text-muted-foreground max-w-md text-xl">
                Subscribe to our newsletter and Save your <span className="text-orange-500">20% money</span> with
                discount code today.
              </div>
            </div>

            <div className="relative w-full">
              <Input placeholder="Enter your email" className="h-12" />
              <Button className="absolute inset-y-0 end-0 h-12">Subscribe</Button>
            </div>

            <AlertDialogFooter className="flex items-center gap-2">
              <Checkbox id="checkbox" />
              <Label htmlFor="checkbox" className="text-muted-foreground">
                Do not show this window
              </Label>
            </AlertDialogFooter>
          </div>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export { NewSlatterAlertDialog }
