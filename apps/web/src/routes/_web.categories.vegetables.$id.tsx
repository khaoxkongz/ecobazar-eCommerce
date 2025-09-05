import { Icons } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { createFileRoute } from "@tanstack/react-router"
import { CheckIcon, HeartIcon, MinusIcon, PlusIcon, ShoppingBasket, StarIcon } from "lucide-react"

import { Container, ContainerWrapper } from "@/components/container"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProductCard } from "@/modules/web/components/product-card"
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"
import * as React from "react"
import { vetgetables } from "./_web.categories.vegetables.route"

export const Route = createFileRoute("/_web/categories/vegetables/$id")({
  beforeLoad: ({ params: { id } }) => ({
    getTitle: () => vetgetables.find((vetgetable?) => vetgetable?.id === id)?.title,
  }),
  head: () => ({ meta: [{ title: "Red Chili | Ecobazar eCommerce" }] }),
  loader: ({ params: { id } }) => {
    return {
      vetgetable: vetgetables.find((vetgetable?) => vetgetable?.id === id),
      categories: [],
      reviews: [
        {
          id: "CMM-00001",
          title: "Kristin Watson",
          message: "Duis at ullamcorper nulla, eu dictum eros.",
          time: "2 min ago",
        },
        {
          id: "CMM-00002",
          title: "Jane Cooper",
          message: `Keep the soil evenly moist for the healthiest growth. If the sun gets too hot, Chinese cabbage tends to "bolt" or go to seed; in long periods of heat, some kind of shade may be helpful. Watch out for snails, as they will harm the plants.`,
          time: "30 Apr, 2021",
        },
        {
          id: "CMM-00003",
          title: "Jacob Jones",
          message: " Vivamus eget euismod magna. Nam sed lacinia nibh, et lacinia lacus.",
          time: "2 min ago",
        },
        {
          id: "CMM-00004",
          title: "Ralph Edwards",
          message: `200+ Canton Pak Choi Bok Choy Chinese Cabbage Seeds Heirloom Non-GMO Productive Brassica rapa VAR. chinensis, a.k.a. Canton's Choice, Bok Choi, from USA`,
          time: "2 min ago",
        },
      ],
      relatedVetgetables: [
        {
          id: 1,
          title: "Green Apple",
          description: "",
          price: 14.99,
          isDiscount: true,
          discountPrice: 20.99,
          img: { url: "/green-apple-picture.png", alt: "Green Apple Picture" },
        },
        {
          id: 2,
          title: "Chaines Cabbage",
          description: "",
          price: 14.99,
          isDiscount: false,
          discountPrice: 0,
          img: { url: "/chaines-cabbage-picture.png", alt: "Chaines Cabbage Picture" },
        },
        {
          id: 3,
          title: "Green Capsicum",
          description: "",
          price: 14.99,
          isDiscount: false,
          discountPrice: 0,
          img: { url: "/green-capsicum-picture.png", alt: "Green Capsicum Picture" },
        },
        {
          id: 4,
          title: "Ladies Finger",
          description: "",
          price: 14.99,
          isDiscount: false,
          discountPrice: 0,
          img: { url: "/ladies-finger-picture.png", alt: "Ladies Finger Picture" },
        },
      ],
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { vetgetable, reviews, relatedVetgetables } = Route.useLoaderData()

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
    <div className="flex flex-1 flex-col gap-10 py-10">
      <ContainerWrapper>
        <Container>
          <section className="theme-container">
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
                  <img src={vetgetable?.img.url} alt={vetgetable?.img.alt} width={80} height={80} />
                </picture>

                <picture
                  className={cn({
                    "border-primary border": current === 2,
                  })}
                >
                  <img src={vetgetable?.img.url} alt={vetgetable?.img.alt} width={80} height={80} />
                </picture>

                <picture
                  className={cn({
                    "border-primary border": current === 3,
                  })}
                >
                  <img src={vetgetable?.img.url} alt={vetgetable?.img.alt} width={80} height={80} />
                </picture>

                <picture
                  className={cn({
                    "border-primary border": current === 4,
                  })}
                >
                  <img src={vetgetable?.img.url} alt={vetgetable?.img.alt} width={80} height={80} />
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
                      <img
                        src={vetgetable?.img.url}
                        alt={vetgetable?.img.alt}
                        width={556}
                        height={556}
                        className="size-full"
                      />
                    </picture>
                  </CarouselItem>
                  <CarouselItem>
                    <picture>
                      <img
                        src={vetgetable?.img.url}
                        alt={vetgetable?.img.alt}
                        width={556}
                        height={556}
                        className="size-full"
                      />
                    </picture>
                  </CarouselItem>
                  <CarouselItem>
                    <picture>
                      <img
                        src={vetgetable?.img.url}
                        alt={vetgetable?.img.alt}
                        width={556}
                        height={556}
                        className="size-full"
                      />
                    </picture>
                  </CarouselItem>
                  <CarouselItem>
                    <picture>
                      <img
                        src={vetgetable?.img.url}
                        alt={vetgetable?.img.alt}
                        width={556}
                        height={556}
                        className="size-full"
                      />
                    </picture>
                  </CarouselItem>
                </CarouselContent>
              </Carousel>

              <div className="col-span-2 flex flex-1 flex-col gap-4">
                <div className="flex flex-col gap-4 border-b pb-6">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl font-semibold">{vetgetable?.title}</div>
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
                      ${vetgetable?.price}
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
                    Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nulla
                    nibh diam, blandit vel consequat nec, ultrices et ipsum. Nulla varius magna a consequat
                    pulvinar.{" "}
                  </div>
                </div>

                <div className="flex gap-2.5 border-b pb-6">
                  <div className="flex size-fit h-12 items-center gap-2.5 rounded-full border p-2">
                    <Button size="icon" variant="outline" className="size-7 rounded-full">
                      <MinusIcon />
                    </Button>

                    <span>5</span>

                    <Button size="icon" variant="outline" className="size-7 rounded-full">
                      <PlusIcon />
                    </Button>
                  </div>

                  <Button className="h-12 flex-1 rounded-full [&_svg:not([class*='size-'])]:size-6">
                    <span>Add to Cart</span>
                    <ShoppingBasket className="size-6" />
                  </Button>

                  <Button
                    size="icon"
                    variant="outline"
                    className="bg-primary-foreground text-primary/70 hover:text-primary/90 h-12 w-12 rounded-full border-none"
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
          </section>
        </Container>
      </ContainerWrapper>

      <Tabs defaultValue="tab-1" className="items-center">
        <TabsList className="h-auto rounded-none border-b bg-transparent p-0">
          <TabsTrigger
            value="tab-1"
            className="text-muted-foreground data-[state=active]:text-foreground data-[state=active]:after:bg-primary relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Descriptions
          </TabsTrigger>
          <TabsTrigger
            value="tab-2"
            className="text-muted-foreground data-[state=active]:text-foreground data-[state=active]:after:bg-primary relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Additional Information
          </TabsTrigger>
          <TabsTrigger
            value="tab-3"
            className="text-muted-foreground data-[state=active]:text-foreground data-[state=active]:after:bg-primary relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Customer Feedback
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab-1" className="w-full">
          <ContainerWrapper>
            <Container>
              <div className="theme-container grid grid-cols-2 gap-4 py-4">
                <div className="text-muted-foreground flex flex-col gap-4 text-sm">
                  <div>
                    Sed commodo aliquam dui ac porta. Fusce ipsum felis, imperdiet at posuere ac, viverra at mauris.
                    Maecenas tincidunt ligula a sem vestibulum pharetra. Maecenas auctor tortor lacus, nec laoreet nisi
                    porttitor vel. Etiam tincidunt metus vel dui interdum sollicitudin. Mauris sem ante, vestibulum nec
                    orci vitae, aliquam mollis lacus. Sed et condimentum arcu, id molestie tellus. Nulla facilisi. Nam
                    scelerisque vitae justo a convallis. Morbi urna ipsum, placerat quis commodo quis, egestas elementum
                    leo. Donec convallis mollis enim. Aliquam id mi quam. Phasellus nec fringilla elit.
                  </div>

                  <div>
                    Nulla mauris tellus, feugiat quis pharetra sed, gravida ac dui. Sed iaculis, metus faucibus
                    elementum tincidunt, turpis mi viverra velit, pellentesque tristique neque mi eget nulla. Proin
                    luctus elementum neque et pharetra.
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <Button size="icon" className="size-4 rounded-full">
                        <CheckIcon className="size-2.5" />
                      </Button>
                      <span>100 g of fresh leaves provides.</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Button size="icon" className="size-4 rounded-full">
                        <CheckIcon className="size-2.5" />
                      </Button>
                      <span>Aliquam ac est at augue volutpat elementum.</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button size="icon" className="size-4 rounded-full">
                        <CheckIcon className="size-2.5" />
                      </Button>
                      <span>Quisque nec enim eget sapien molestie.</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button size="icon" className="size-4 rounded-full">
                        <CheckIcon className="size-2.5" />
                      </Button>
                      <span>Proin convallis odio volutpat finibus posuere.</span>
                    </div>
                  </div>

                  <div>
                    Cras et diam maximus, accumsan sapien et, sollicitudin velit. Nulla blandit eros non turpis lobortis
                    iaculis at ut massa.
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <picture>
                    <img
                      src="/fast-delivery-bg-card.png"
                      alt="Background Card for Fast Delivery"
                      width={660}
                      height={300}
                      className="h-auto w-full"
                    />
                  </picture>

                  <div className="shadow-xs flex justify-between rounded-lg border bg-transparent p-4">
                    <div className="flex items-center gap-4">
                      <picture>
                        <img src="/price-tag-icon.png" alt="Price Tag Icon" width={32} height={32} />
                      </picture>

                      <div className="flex flex-col">
                        <div>64% Discount</div>
                        <div className="text-muted-foreground">Save your 64% money with us</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <picture>
                        <img src="/leaf-icon.png" alt="Leaf Icon" width={32} height={32} />
                      </picture>

                      <div className="flex flex-col">
                        <div>100% Organic</div>
                        <div className="text-muted-foreground">100% Organic Vegetables</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Container>
          </ContainerWrapper>
        </TabsContent>
        <TabsContent value="tab-2" className="w-full">
          <ContainerWrapper>
            <Container>
              <div className="theme-container grid grid-cols-2 gap-4 py-4">
                <div className="flex flex-col gap-4 text-sm">
                  <div>
                    Weight: <span className="text-muted-foreground">03</span>
                  </div>

                  <div>
                    Color: <span className="text-muted-foreground">Green</span>
                  </div>

                  <div>
                    Type: <span className="text-muted-foreground">Organic</span>
                  </div>

                  <div>
                    Category: <span className="text-muted-foreground">Vegetables</span>
                  </div>

                  <div>
                    Stock Status: <span className="text-muted-foreground">Available (5,413)</span>
                  </div>

                  <div>
                    Tags:{" "}
                    {["Vegetables", "Healthy", "Chinese", "Cabbage", "Green Cabbage"].map((item, index) => (
                      <span key={index} className="text-muted-foreground">
                        {item.concat(", ")}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <picture>
                    <img
                      src="/fast-delivery-bg-card.png"
                      alt="Background Card for Fast Delivery"
                      width={660}
                      height={300}
                      className="h-auto w-full"
                    />
                  </picture>

                  <div className="shadow-xs flex justify-between rounded-lg border bg-transparent p-4">
                    <div className="flex items-center gap-4">
                      <picture>
                        <img src="/price-tag-icon.png" alt="Price Tag Icon" width={32} height={32} />
                      </picture>

                      <div className="flex flex-col">
                        <div>64% Discount</div>
                        <div className="text-muted-foreground">Save your 64% money with us</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <picture>
                        <img src="/leaf-icon.png" alt="Leaf Icon" width={32} height={32} />
                      </picture>

                      <div className="flex flex-col">
                        <div>100% Organic</div>
                        <div className="text-muted-foreground">100% Organic Vegetables</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Container>
          </ContainerWrapper>
        </TabsContent>
        <TabsContent value="tab-3" className="w-full">
          <ContainerWrapper>
            <Container>
              <div className="theme-container grid grid-cols-2 gap-4 py-4">
                <div className="flex flex-col gap-4">
                  {reviews.map((review, index) => (
                    <div
                      className={cn(
                        "[.border-b]:pb-4 flex flex-col gap-2.5",
                        index !== reviews.length - 1 && "border-b"
                      )}
                    >
                      <div className="flex justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="size-10">
                            <AvatarImage />
                            <AvatarFallback>CN</AvatarFallback>
                          </Avatar>

                          <div>
                            <div>{review.title}</div>

                            <div className="flex items-center gap-px">
                              {Array.from({ length: 5 }).map((_, index) => (
                                <StarIcon key={index} className="size-3 fill-current stroke-1 text-amber-400" />
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="text-muted-foreground">{review.time}</div>
                      </div>

                      <div className="text-muted-foreground">{review.message}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Container>
          </ContainerWrapper>
        </TabsContent>
      </Tabs>

      <ContainerWrapper>
        <Container>
          <section className="theme-container flex flex-col gap-4">
            <div className="text-center text-3xl font-medium">Related Products</div>

            <div className="grid grid-cols-4 gap-5">
              {relatedVetgetables.map((item) => (
                <ProductCard
                  key={item.id}
                  product={{
                    id: item.id,
                    title: item.title,
                    description: item.description,
                    price: item.price,
                    isOutOfStock: false,
                    isDiscount: item.isDiscount,
                    discountPrice: item.discountPrice,
                    img: { url: item.img.url, alt: item.img.alt },
                  }}
                />
              ))}
            </div>
          </section>
        </Container>
      </ContainerWrapper>
    </div>
  )
}
