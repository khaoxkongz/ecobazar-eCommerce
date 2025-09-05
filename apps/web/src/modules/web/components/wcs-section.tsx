import { cn } from "@/lib/utils"
import { ArrowLeft, ArrowRight, StarIcon } from "lucide-react"
import * as React from "react"
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar"
import { Button } from "../../../components/ui/button"
import { Card, CardContent, CardFooter } from "../../../components/ui/card"
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "../../../components/ui/carousel"

function WcsSection({ className, ...props }: React.ComponentProps<"div">) {
  const [api, setApi] = React.useState<CarouselApi>()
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
    if (!api) return
    onSelect(api)
    api.on("reInit", onSelect)
    api.on("select", onSelect)

    return () => {
      api?.off("select", onSelect)
    }
  }, [api, onSelect])

  return (
    <div className={cn("relative", className)} {...props}>
      <div className="container-wrapper">
        <div className="container overflow-hidden">
          <section className="theme-container flex flex-col items-center gap-10">
            <div className="flex w-full flex-1 items-center justify-between">
              <div className="flex flex-col">
                <div className="text-primary uppercase">Testimonials</div>
                <div className="text-4xl font-semibold">What Our Customer Says</div>
              </div>

              <div className="flex items-center gap-1">
                <Button size="icon" className="rounded-full" disabled={!canScrollPrev} onClick={scrollPrev}>
                  <ArrowLeft />
                  <span className="sr-only">Previous slide</span>
                </Button>
                <Button size="icon" className="rounded-full" disabled={!canScrollNext} onClick={scrollNext}>
                  <ArrowRight />
                  <span className="sr-only">Next slide</span>
                </Button>
              </div>
            </div>

            <Carousel>
              <CarouselContent>
                <CarouselItem className="basis-1/3">
                  <Card className="bg-card shadow-xs overflow-hidden rounded-xl border py-4 outline-none transition-all">
                    <div className="px-6">
                      <picture className="size-full">
                        <img src="/quotation-mark-icon.png" alt="Quotation Mark Icon" width={32} height={26} />
                      </picture>
                    </div>

                    <CardContent>
                      Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu
                      magna dictum, bibendum cursus velit sodales. Donec sed neque eget
                    </CardContent>

                    <CardFooter className="flex items-center gap-2.5 px-6">
                      <Avatar className="size-12">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>

                      <div className="flex flex-col gap-px text-sm">
                        <div>Robert Fox</div>
                        <div className="text-muted-foreground text-xs">Customer</div>
                      </div>

                      <div className="ml-auto flex gap-px [&_svg]:size-4 [&_svg]:shrink-0">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <StarIcon key={index} className="fill-current stroke-1 text-amber-400" />
                        ))}
                      </div>
                    </CardFooter>
                  </Card>
                </CarouselItem>

                <CarouselItem className="basis-1/3">
                  <Card className="bg-card shadow-xs overflow-hidden rounded-xl border py-4 outline-none transition-all">
                    <div className="px-6">
                      <picture className="size-full">
                        <img src="/quotation-mark-icon.png" alt="Quotation Mark Icon" width={32} height={26} />
                      </picture>
                    </div>

                    <CardContent>
                      Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu
                      magna dictum, bibendum cursus velit sodales. Donec sed neque eget
                    </CardContent>

                    <CardFooter className="flex items-center gap-2.5 px-6">
                      <Avatar className="size-12">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>

                      <div className="flex flex-col gap-px text-sm">
                        <div>Dianne Russell</div>
                        <div className="text-muted-foreground text-xs">Customer</div>
                      </div>

                      <div className="ml-auto flex gap-px [&_svg]:size-4 [&_svg]:shrink-0">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <StarIcon key={index} className="fill-current stroke-1 text-amber-400" />
                        ))}
                      </div>
                    </CardFooter>
                  </Card>
                </CarouselItem>

                <CarouselItem className="basis-1/3">
                  <Card className="bg-card shadow-xs overflow-hidden rounded-xl border py-4 outline-none transition-all">
                    <div className="px-6">
                      <picture className="size-full">
                        <img src="/quotation-mark-icon.png" alt="Quotation Mark Icon" width={32} height={26} />
                      </picture>
                    </div>

                    <CardContent>
                      Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu
                      magna dictum, bibendum cursus velit sodales. Donec sed neque eget
                    </CardContent>

                    <CardFooter className="flex items-center gap-2.5 px-6">
                      <Avatar className="size-12">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>

                      <div className="flex flex-col gap-px text-sm">
                        <div>Eleanor Pena</div>
                        <div className="text-muted-foreground text-xs">Customer</div>
                      </div>

                      <div className="ml-auto flex gap-px [&_svg]:size-4 [&_svg]:shrink-0">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <StarIcon key={index} className="fill-current stroke-1 text-amber-400" />
                        ))}
                      </div>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              </CarouselContent>
            </Carousel>
          </section>
        </div>
      </div>
    </div>
  )
}

export { WcsSection }
