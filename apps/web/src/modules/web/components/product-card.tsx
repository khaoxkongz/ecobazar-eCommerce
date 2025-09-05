import { Icons } from "@/components/icons"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/hooks/use-cart-store"
import { useFavorites } from "@/hooks/use-favorites-store"
import { cn } from "@/lib/utils"

import {
  ArrowDownIcon,
  ArrowUpIcon,
  EyeIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBasket,
  StarIcon,
} from "lucide-react"
import * as React from "react"

function ProductCard({
  product,
}: {
  product: {
    id: string
    title: string
    description: string
    price: number
    isOutOfStock: boolean
    isDiscount: boolean
    discountPrice: number
    img: {
      url: string
      alt: string
    }
  }
}) {
  const { addToCart } = useCart()
  const { favorites, toggleFavorite } = useFavorites()
  const isFavorite = React.useMemo(() => favorites.some((favItem) => favItem.id === product.id), [favorites])

  const [quantity, setQuantity] = React.useState(1)

  const [open, setOpen] = React.useState(false)

  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev()
  }, [api])

  const scrollNext = React.useCallback(() => {
    api?.scrollNext()
  }, [api])

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  React.useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on("reInit", onSelect)
    api.on("select", onSelect)

    return () => {
      api?.off("select", onSelect)
    }
  }, [api, onSelect])

  return (
    <>
      <Card
        className={cn(
          "group/card",
          "relative isolate overflow-hidden",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible::ring-[3px]",
          "bg-card outline-non rounded-xl border py-px transition-all",
          "hover:border-primary hover:shadow-xl"
        )}
      >
        <picture className="relative">
          <img src={product.img.url} alt={product.img.alt} width={302} height={302} className="size-full" />
        </picture>

        {product.isDiscount ? (
          <Badge variant="destructive" className="absolute left-2 top-2">
            Sale 50%
          </Badge>
        ) : null}

        {product.isOutOfStock ? (
          <Badge className="bg-secondary-foreground absolute left-2 top-2">Out of Stock</Badge>
        ) : null}

        <div className="absolute right-2 top-2 hidden gap-2.5 group-hover/card:flex group-hover/card:flex-col">
          <Button
            size="icon"
            variant="outline"
            className="rounded-full"
            onClick={() =>
              toggleFavorite({
                id: product.id,
                title: product.title,
                description: "",
                price: product.price,
                isOutOfStock: product.isOutOfStock,
                isDiscount: product.isDiscount,
                discountPrice: product.discountPrice,
                img: product.img,
                quantity: 1,
              })
            }
          >
            <HeartIcon className={cn({ "fill-current stroke-1 text-rose-500": !!isFavorite })} />
          </Button>
          <Button size="icon" variant="outline" className="rounded-full" onClick={() => setOpen(true)}>
            <EyeIcon />
          </Button>
        </div>

        <CardHeader>
          <div className="flex flex-col">
            <CardTitle>{product.title}</CardTitle>
            <CardDescription className="flex gap-px">
              <p className="font-medium">{product.price}</p>
              {product.isDiscount ? (
                <span className="text-muted-foreground line-through">{product.discountPrice}</span>
              ) : null}
            </CardDescription>

            <div className="flex gap-px [&_svg]:size-4 [&_svg]:shrink-0">
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon key={index} className="fill-current stroke-1 text-amber-400" />
              ))}
            </div>
          </div>

          <CardAction>
            <Button
              type="button"
              size="icon"
              variant="outline"
              onClick={() =>
                addToCart({
                  id: product.id,
                  title: product.title,
                  description: "",
                  price: product.price,
                  isOutOfStock: product.isOutOfStock,
                  isDiscount: product.isDiscount,
                  discountPrice: product.discountPrice,
                  img: product.img,
                  quantity: 1,
                })
              }
              className={cn(
                "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm outline-none",
                "shadow-xs size-9 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
                "group-hover/card:bg-primary group-hover/card:text-secondary rounded-full transition-colors duration-150"
              )}
            >
              <ShoppingBasket />
            </Button>
          </CardAction>
        </CardHeader>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full sm:max-w-7xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your account and remove your data from our
              servers.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-[80px_1fr_1fr_1fr_1fr] gap-10">
            <div className="flex flex-col items-center justify-center gap-4">
              <Button
                size="icon"
                variant="outline"
                className="mb-auto rounded-full"
                disabled={!canScrollPrev}
                onClick={scrollPrev}
              >
                <ArrowUpIcon />
                <span className="sr-only">Previous slide</span>
              </Button>

              <picture
                className={cn({
                  "border-primary border": current === 1,
                })}
              >
                <img src={product.img.url} alt={product.img.alt} width={80} height={80} />
              </picture>

              <picture
                className={cn({
                  "border-primary border": current === 2,
                })}
              >
                <img src={product.img.url} alt={product.img.alt} width={80} height={80} />
              </picture>

              <picture
                className={cn({
                  "border-primary border": current === 3,
                })}
              >
                <img src={product.img.url} alt={product.img.alt} width={80} height={80} />
              </picture>

              <picture
                className={cn({
                  "border-primary border": current === 4,
                })}
              >
                <img src={product.img.url} alt={product.img.alt} width={80} height={80} />
              </picture>

              <Button
                size="icon"
                variant="outline"
                className="mt-auto rounded-full"
                disabled={!canScrollNext}
                onClick={scrollNext}
              >
                <ArrowDownIcon />
                <span className="sr-only">Next slide</span>
              </Button>
            </div>

            <Carousel opts={{ loop: true }} setApi={setApi} className="col-span-2">
              <CarouselContent>
                <CarouselItem>
                  <picture>
                    <img src={product.img.url} alt={product.img.alt} width={556} height={556} className="size-full" />
                  </picture>
                </CarouselItem>
                <CarouselItem>
                  <picture>
                    <img src={product.img.url} alt={product.img.alt} width={556} height={556} className="size-full" />
                  </picture>
                </CarouselItem>
                <CarouselItem>
                  <picture>
                    <img src={product.img.url} alt={product.img.alt} width={556} height={556} className="size-full" />
                  </picture>
                </CarouselItem>
                <CarouselItem>
                  <picture>
                    <img src={product.img.url} alt={product.img.alt} width={556} height={556} className="size-full" />
                  </picture>
                </CarouselItem>
              </CarouselContent>
            </Carousel>

            <div className="col-span-2 flex flex-1 flex-col gap-4">
              <div className="flex flex-col gap-4 border-b pb-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl font-semibold">{product.title}</div>
                  <Badge>In Stock</Badge>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-px [&_svg]:size-4">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <StarIcon key={index} className="fill-current stroke-1 text-amber-400" />
                    ))}

                    <span className="text-muted-foreground/80">4 Review</span>
                  </div>

                  <Separator orientation="vertical" />

                  <div className="flex items-center gap-1.5">
                    <div>SKU:</div>
                    <div className="text-muted-foreground/80">2,51,594</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <div className="text-muted-foreground text-xl font-normal line-through opacity-50">
                    ${product.price}
                  </div>
                  <div className="text-primary text-2xl">$17.28</div>
                  <Badge variant="destructive" className="bg-destructive/10 text-destructive text-sm">
                    64% Off
                  </Badge>
                </div>
              </div>

              <div className="flex flex-col gap-4 border-b pb-6">
                <div className="flex items-center justify-between">
                  <div>Brand:</div>

                  <div className="flex items-center justify-center gap-1.5">
                    <div>Shared Item:</div>

                    <Button
                      size="icon"
                      variant="ghost"
                      className="rounded-full has-[>svg]:size-6 [&_svg:not([class*='size-'])]:size-6"
                    >
                      <Icons.Facebook />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="rounded-full has-[>svg]:size-6 [&_svg:not([class*='size-'])]:size-6"
                    >
                      <Icons.Instagram />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="rounded-full has-[>svg]:size-6 [&_svg:not([class*='size-'])]:size-6"
                    >
                      <Icons.Threads />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="rounded-full has-[>svg]:size-6 [&_svg:not([class*='size-'])]:size-6"
                    >
                      <Icons.TikTok />
                    </Button>
                  </div>
                </div>

                <div className="text-muted-foreground/70">
                  Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nulla nibh
                  diam, blandit vel consequat nec, ultrices et ipsum. Nulla varius magna a consequat pulvinar.{" "}
                </div>
              </div>

              <div className="flex gap-2.5 border-b pb-6">
                <div className="flex size-fit h-12 items-center gap-2.5 rounded-full border p-2">
                  <Button
                    size="icon"
                    variant="outline"
                    className="size-7 rounded-full"
                    onClick={() => setQuantity((prev) => prev - 1)}
                  >
                    <MinusIcon />
                  </Button>

                  <span>{quantity}</span>

                  <Button
                    size="icon"
                    variant="outline"
                    className="size-7 rounded-full"
                    onClick={() => setQuantity((prev) => prev + 1)}
                  >
                    <PlusIcon />
                  </Button>
                </div>

                <Button
                  className="h-12 flex-1 rounded-full [&_svg:not([class*='size-'])]:size-6"
                  onClick={() => {
                    addToCart({
                      id: product.id,
                      title: product.title,
                      description: "",
                      price: product.price,
                      isOutOfStock: product.isOutOfStock,
                      isDiscount: product.isDiscount,
                      discountPrice: product.discountPrice,
                      img: product.img,
                      quantity,
                    })
                    setOpen(false)
                  }}
                >
                  <span>Add to Cart</span>
                  <ShoppingBasket className="size-6" />
                </Button>

                <Button
                  size="icon"
                  variant="outline"
                  className={cn(
                    "bg-primary-foreground text-primary/70 hover:text-primary/90 h-12 w-12 rounded-full border-none [&_svg]:size-6",
                    {
                      "[&_svg]:fill-current [&_svg]:stroke-1 [&_svg]:text-rose-500": !!isFavorite,
                    }
                  )}
                  onClick={() =>
                    toggleFavorite({
                      id: product.id,
                      title: product.title,
                      description: "",
                      price: product.price,
                      isOutOfStock: product.isOutOfStock,
                      isDiscount: product.isDiscount,
                      discountPrice: product.discountPrice,
                      img: product.img,
                      quantity: 1,
                    })
                  }
                >
                  <HeartIcon />
                </Button>
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <div>Category:</div>
                  <div className="text-muted-foreground/80">Vegetables</div>
                </div>

                <div className="flex items-center gap-2">
                  <div>Tag:</div>
                  <div className="flex items-center gap-1.5">
                    {["Vegetables", "Healthy", "Chinese", "Cabbage", "Green Cabbage"].map((item, index) => (
                      <div key={index} className="text-muted-foreground/80">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export { ProductCard }
