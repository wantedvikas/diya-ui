import { Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { FeaturedIcon } from "@/components/ui/featured-icon"

export default function Demo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete order</Button>
      </DialogTrigger>
      <DialogContent showClose={false} className="max-w-sm">
        <FeaturedIcon variant="destructive">
          <Trash2 />
        </FeaturedIcon>
        <DialogHeader>
          <DialogTitle>Delete order 1042?</DialogTitle>
          <DialogDescription>You cannot get it back after this.</DialogDescription>
        </DialogHeader>
        <DialogFooter className="[&>*]:flex-1">
          <DialogClose asChild>
            <Button>Keep it</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive">Delete</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
