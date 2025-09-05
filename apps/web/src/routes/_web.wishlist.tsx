import { Container, ContainerWrapper } from "@/components/container"
import { Icons } from "@/components/icons"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useCart } from "@/hooks/use-cart-store"
import { useFavorites } from "@/hooks/use-favorites-store"

import { createFileRoute, Link } from "@tanstack/react-router"
import { XIcon } from "lucide-react"

export const Route = createFileRoute("/_web/wishlist")({
  beforeLoad: () => ({ getTitle: () => "Wishlist" }),
  component: RouteComponent,
  head: () => ({ meta: [{ title: "My Wishlist | Ecobazar eCommerce" }] }),
})

function RouteComponent() {
  const { favorites, removeFavorite } = useFavorites()
  const { carts, addToCart, removeFromCart } = useCart()

  return (
    <div className="flex flex-1 flex-col gap-10 py-6">
      <div className="text-center text-3xl font-semibold leading-tight">My Wishlist</div>

      <ContainerWrapper>
        <Container>
          <Card className="gap-0 py-0">
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-muted-foreground uppercase">Product</TableHead>
                    <TableHead className="text-muted-foreground uppercase">Price</TableHead>
                    <TableHead className="text-muted-foreground text-center uppercase">Stock Status</TableHead>
                    <TableHead className="w-[100px]"></TableHead>
                    <TableHead className="w-[100px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {favorites.map((favorite) => {
                    const isCarted = carts.some((cartItem) => cartItem.id === favorite.id)

                    return (
                      <TableRow>
                        <TableCell>
                          <div className="flex items-center gap-5">
                            <picture>
                              <img src={favorite.img.url} alt={favorite.img.alt} width={100} height={100} />
                            </picture>

                            <div>{favorite.title}</div>
                          </div>
                        </TableCell>
                        <TableCell>{favorite.price}</TableCell>
                        <TableCell className="mx-auto text-center">
                          <Badge className="bg-primary-foreground text-primary border-primary/30 text-sm">
                            In Stock
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {isCarted ? (
                            <Button
                              variant="destructive"
                              className="rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-500 hover:bg-rose-500/35"
                              onClick={() => removeFromCart(favorite.id)}
                            >
                              Remove from cart
                            </Button>
                          ) : (
                            <Button
                              className="rounded-full"
                              onClick={() =>
                                addToCart({
                                  id: favorite.id,
                                  title: favorite.title,
                                  description: "",
                                  price: favorite.price,
                                  isOutOfStock: favorite.isOutOfStock,
                                  isDiscount: favorite.isDiscount,
                                  discountPrice: favorite.discountPrice,
                                  img: favorite.img,
                                  quantity: 1,
                                })
                              }
                            >
                              Add to cart
                            </Button>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="rounded-full"
                            onClick={() => removeFavorite(favorite.id)}
                          >
                            <XIcon />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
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
        </Container>
      </ContainerWrapper>
    </div>
  )
}
