import { cn } from "@/lib/utils"

import { Link } from "@tanstack/react-router"

import { buttonVariants } from "../../../components/ui/button"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../../../components/ui/carousel"

function CategoriesSection({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("bg-secondary relative", className)} {...props}>
      <div className="container-wrapper">
        <div className="container">
          <section className="theme-container flex flex-1 flex-col gap-10">
            <div className="flex justify-between">
              <h2 className="text-4xl">Shop by Top Categories</h2>

              <Link to="/" className={cn(buttonVariants({ variant: "link" }))}>
                View All
              </Link>
            </div>

            <Carousel>
              <CarouselContent>
                <CarouselItem className="basis-1/6">
                  <div
                    className={cn(
                      "bg-card hover:border-primary focus-visible:border-ring focus-visible:ring-ring/50 focus-visible::ring-[3px] outline-non group/card relative overflow-hidden rounded-xl border py-px transition-all hover:shadow-xl",
                      "flex flex-col items-center gap-4 py-8"
                    )}
                  >
                    <picture>
                      <img
                        src="/vegetable-categories-picture.png"
                        alt="Vegetable Categories Picture"
                        width={80}
                        height={80}
                      />
                    </picture>

                    <div className="flex flex-col items-center gap-px">
                      <h5>Vegetables</h5>
                      <p className="text-muted-foreground text-xs">165 Products</p>
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem className="basis-1/6">
                  <div
                    className={cn(
                      "bg-card hover:border-primary focus-visible:border-ring focus-visible:ring-ring/50 focus-visible::ring-[3px] outline-non group/card relative overflow-hidden rounded-xl border py-px transition-all hover:shadow-xl",
                      "flex flex-col items-center gap-4 py-8"
                    )}
                  >
                    <picture>
                      <img
                        src="/fruits-categories-picture.png"
                        alt="Vegetable Categories Picture"
                        width={80}
                        height={80}
                      />
                    </picture>

                    <div className="flex flex-col items-center gap-px">
                      <h5>Fresh Fruit</h5>
                      <p className="text-muted-foreground text-xs">137 Products</p>
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem className="basis-1/6">
                  <div
                    className={cn(
                      "bg-card hover:border-primary focus-visible:border-ring focus-visible:ring-ring/50 focus-visible::ring-[3px] outline-non group/card relative overflow-hidden rounded-xl border py-px transition-all hover:shadow-xl",
                      "flex flex-col items-center gap-4 py-8"
                    )}
                  >
                    <picture>
                      <img
                        src="/fish-categories-picture.png"
                        alt="Vegetable Categories Picture"
                        width={80}
                        height={80}
                      />
                    </picture>

                    <div className="flex flex-col items-center gap-px">
                      <h5>Fish</h5>
                      <p className="text-muted-foreground text-xs">34 Products</p>
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem className="basis-1/6">
                  <div
                    className={cn(
                      "bg-card hover:border-primary focus-visible:border-ring focus-visible:ring-ring/50 focus-visible::ring-[3px] outline-non group/card relative overflow-hidden rounded-xl border py-px transition-all hover:shadow-xl",
                      "flex flex-col items-center gap-4 py-8"
                    )}
                  >
                    <picture>
                      <img
                        src="/meat-categories-picture.png"
                        alt="Vegetable Categories Picture"
                        width={80}
                        height={80}
                      />
                    </picture>

                    <div className="flex flex-col items-center gap-px">
                      <h5>Meat</h5>
                      <p className="text-muted-foreground text-xs">165 Products</p>
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem className="basis-1/6">
                  <div
                    className={cn(
                      "bg-card hover:border-primary focus-visible:border-ring focus-visible:ring-ring/50 focus-visible::ring-[3px] outline-non group/card relative overflow-hidden rounded-xl border py-px transition-all hover:shadow-xl",
                      "flex flex-col items-center gap-4 py-8"
                    )}
                  >
                    <picture>
                      <img
                        src="/soft-drink-categories-picture.png"
                        alt="Vegetable Categories Picture"
                        width={80}
                        height={80}
                      />
                    </picture>

                    <div className="flex flex-col items-center gap-px">
                      <h5>Water and Drinks</h5>
                      <p className="text-muted-foreground text-xs">48 Products</p>
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem className="basis-1/6">
                  <div
                    className={cn(
                      "bg-card hover:border-primary focus-visible:border-ring focus-visible:ring-ring/50 focus-visible::ring-[3px] outline-non group/card relative overflow-hidden rounded-xl border py-px transition-all hover:shadow-xl",
                      "flex flex-col items-center gap-4 py-8"
                    )}
                  >
                    <picture>
                      <img
                        src="/snacks-categories-picture.png"
                        alt="Vegetable Categories Picture"
                        width={80}
                        height={80}
                      />
                    </picture>

                    <div className="flex flex-col items-center gap-px">
                      <h5>Snacks</h5>
                      <p className="text-muted-foreground text-xs">165 Products</p>
                    </div>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselNext />
              <CarouselPrevious />
            </Carousel>
          </section>
        </div>
      </div>
    </div>
  )
}

export { CategoriesSection }
