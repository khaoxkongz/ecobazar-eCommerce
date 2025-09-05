import { Container, ContainerWrapper } from "@/components/container"
import { Icons } from "@/components/icons"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useCart } from "@/hooks/use-cart-store"
import { cn } from "@/lib/utils"

import { createFileRoute, Link } from "@tanstack/react-router"
import { MinusIcon, PlusIcon, XIcon } from "lucide-react"

export const Route = createFileRoute("/_web/shopping-cart/")({
  beforeLoad: () => ({ getTitle: () => "My Shopping Cart" }),
  component: RouteComponent,
  head: () => ({ meta: [{ title: "My Shopping Cart | Ecobazar eCommerce" }] }),
})

function RouteComponent() {
  const { carts, updateQuantity, removeFromCart } = useCart()
  const subTotal = carts.reduce((acc, curr) => (acc += curr.price * curr.quantity), 0)

  function handleMinus(id: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(id)
    }

    updateQuantity(id, quantity)
  }

  function handlePlus(id: string, quantity: number) {
    updateQuantity(id, quantity)
  }

  return (
    <div className="flex flex-1 flex-col gap-10 py-6">
      <div className="text-center text-3xl font-semibold leading-tight">My Shopping Cart</div>

      <ContainerWrapper>
        <Container className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-2.5">
            <Card className="gap-0 py-0">
              <CardContent className="px-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-muted-foreground uppercase">Product</TableHead>
                      <TableHead className="text-muted-foreground uppercase">Price</TableHead>
                      <TableHead className="text-muted-foreground text-center uppercase">Quantity</TableHead>
                      <TableHead className="text-muted-foreground text-center uppercase">Sub Total</TableHead>
                      <TableHead className="w-[100px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {carts.map((cart) => (
                      <TableRow key={cart.id}>
                        <TableCell>
                          <div className="flex items-center gap-5">
                            <picture>
                              <img src={cart.img.url} alt={cart.img.alt} width={100} height={100} />
                            </picture>

                            <div>{cart.title}</div>
                          </div>
                        </TableCell>
                        <TableCell>{cart.price} THB</TableCell>
                        <TableCell>
                          <div className="mx-auto flex w-fit flex-1 items-center justify-center gap-2.5 rounded-full border p-2">
                            <Button
                              size="icon"
                              variant="outline"
                              className="size-6 rounded-full"
                              onClick={() => handleMinus(cart.id, cart.quantity - 1)}
                            >
                              <MinusIcon />
                            </Button>

                            <div>{cart.quantity}</div>

                            <Button
                              size="icon"
                              variant="outline"
                              className="size-6 rounded-full"
                              onClick={() => handlePlus(cart.id, cart.quantity + 1)}
                            >
                              <PlusIcon />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">{cart.price * cart.quantity} THB</TableCell>
                        <TableCell>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="rounded-full"
                            onClick={() => removeFromCart(cart.id)}
                          >
                            <XIcon />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>

              <CardFooter className="[.border-t]:py-6 border-t px-2">
                <div className="flex items-center gap-1.5">
                  <div>Share:</div>

                  <div className="flex items-center gap-1.5">
                    <Link
                      to="/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="text-muted-foreground hover:text-primary inline-flex shrink-0 [&_svg]:size-7 [&_svg]:shrink-0"
                    >
                      <Icons.Facebook className="text-primary fill-current" />
                    </Link>

                    <Link
                      to="/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="text-muted-foreground hover:text-primary inline-flex shrink-0 [&_svg]:size-6 [&_svg]:shrink-0"
                    >
                      <Icons.Instagram />
                    </Link>

                    <Link
                      to="/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Tiktok"
                      className="text-muted-foreground hover:text-primary inline-flex shrink-0 [&_svg]:size-6 [&_svg]:shrink-0"
                    >
                      <Icons.TikTok />
                    </Link>

                    <Link
                      to="/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter"
                      className="text-muted-foreground hover:text-primary inline-flex shrink-0 [&_svg]:size-6 [&_svg]:shrink-0"
                    >
                      <Icons.Twitter />
                    </Link>
                  </div>
                </div>
              </CardFooter>
            </Card>

            <Card>
              <CardContent className="flex items-center justify-between gap-5">
                <div className="font-medium">Coupon Code</div>

                <div className="relative flex-1">
                  <Input placeholder="Enter code..." className="rounded-full" />
                  <Button className="absolute inset-y-0 end-0 rounded-full">Apply Coupon</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="col-span-1 h-fit">
            <CardHeader>
              <CardTitle>Cart Total</CardTitle>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col gap-2.5">
              <div className="flex items-center justify-between border-b pb-2.5">
                <div>Subtotal:</div>

                <div>{subTotal} THB</div>
              </div>

              <div className="flex items-center justify-between border-b pb-2.5">
                <div>Shipping:</div>

                <div className="font-medium">Free</div>
              </div>

              <div className="flex items-center justify-between">
                <div>Total:</div>

                <div className="text-xl font-medium">{subTotal} THB</div>
              </div>
            </CardContent>

            <CardFooter>
              <Link to="/shopping-cart/checkout" className={cn(buttonVariants({ size: "lg" }), "w-full rounded-full")}>
                Proceed to checkout
              </Link>
            </CardFooter>
          </Card>
        </Container>
      </ContainerWrapper>
    </div>
  )
}
