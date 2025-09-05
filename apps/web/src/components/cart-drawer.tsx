import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCart } from "@/hooks/use-cart-store"
import { useNavigate } from "@tanstack/react-router"
import { XIcon } from "lucide-react"
import * as React from "react"

function CartDrawer() {
  const navigate = useNavigate()

  const { open, setOpen, carts, removeFromCart } = useCart()
  const [count, setCount] = React.useState(0)
  const [price, setPrice] = React.useState(0)

  React.useMemo(() => setCount(carts.length), [carts])

  React.useMemo(() => {
    const total = carts.reduce((acc, cur) => acc + cur.price * cur.quantity, 0)
    setPrice(total)
  }, [carts])

  return (
    <Drawer direction="right" open={open} onOpenChange={setOpen}>
      <DrawerContent>
        <DrawerHeader className="sr-only">
          <DrawerTitle>Cart</DrawerTitle>
          <DrawerDescription>Cart</DrawerDescription>
        </DrawerHeader>

        <div className="flex flex-col gap-5 p-4">
          <div className="flex items-center justify-between">
            <div>Shopping Card ({count})</div>

            <DrawerClose>
              <XIcon />
            </DrawerClose>
          </div>

          <div className="flex flex-1 flex-col">
            <ScrollArea className="h-200">
              {carts.map((vetgetable) => (
                <div className="flex items-center gap-2">
                  <picture>
                    <img src={vetgetable.img.url} alt={vetgetable.img.alt} width={120} height={100} />
                  </picture>

                  <div className="flex flex-1 items-center justify-between">
                    <div className="flex flex-col gap-1.5">
                      <div>{vetgetable.title}</div>
                      <div>1KG x {vetgetable.price}</div>
                    </div>

                    <Button
                      size="icon"
                      variant="ghost"
                      className="rounded-full"
                      onClick={() => removeFromCart(vetgetable.id)}
                    >
                      <XIcon />
                    </Button>
                  </div>
                </div>
              ))}
            </ScrollArea>
          </div>
        </div>

        <DrawerFooter>
          <div className="flex items-center justify-between">
            <div>{count} Product</div>

            <div>${price}</div>
          </div>

          <Button
            size="lg"
            className="rounded-full"
            onClick={() => {
              setOpen(false)
              navigate({ to: "/shopping-cart/checkout" })
            }}
          >
            Checkout
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full"
            onClick={() => {
              setOpen(false)
              navigate({ to: "/shopping-cart" })
            }}
          >
            Go To Cart
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export { CartDrawer }
