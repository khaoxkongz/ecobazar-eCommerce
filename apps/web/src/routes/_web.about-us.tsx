import { Container, ContainerWrapper } from "@/components/container"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { LogoCloudSection } from "@/modules/web/components/logo-cloud-section"
import { WcsSection } from "@/modules/web/components/wcs-section"

import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, HeadsetIcon, LeafIcon, PackageIcon, SparklesIcon, TruckIcon } from "lucide-react"

export const Route = createFileRoute("/_web/about-us")({
  beforeLoad: () => ({ getTitle: () => "About Us" }),
  component: RouteComponent,
  head: () => ({ meta: [{ title: "About Us | Echobazar eCommerce" }] }),
})

function RouteComponent() {
  return (
    <>
      <ContainerWrapper className="py-20">
        <Container className="flex items-center gap-5">
          <div className="flex flex-col gap-4 md:basis-1/2">
            <div className="w-full max-w-md text-pretty text-5xl font-semibold">100% Trusted Organic Food Store</div>
            <div className="text-muted-foreground w-full max-w-xl text-pretty text-base font-normal">
              Morbi porttitor ligula in nunc varius sagittis. Proin dui nisi, laoreet ut tempor ac, cursus vitae eros.
              Cras quis ultricies elit. Proin ac lectus arcu. Maecenas aliquet vel tellus at accumsan. Donec a eros non
              massa vulputate ornare. Vivamus ornare commodo ante, at commodo felis congue vitae.
            </div>
          </div>

          <picture className="md:basis-1/2">
            <img src="/harvest-of-joy.png" alt="Harvest of Joy" width={716} height={492} />
          </picture>
        </Container>
      </ContainerWrapper>

      <ContainerWrapper className="bg-muted/30 px-0">
        <Container className="flex items-center gap-5 bg-[url(/bg-golden-field.png)] bg-contain bg-left bg-no-repeat">
          <picture className="md:basis-1/2">
            <img src="/basket-of-bounty.png" alt="Basket of Bounty" width={716} height={492} />
          </picture>

          <div className="flex flex-col gap-4 md:basis-1/2">
            <div className="w-full max-w-md text-pretty text-5xl font-semibold">100% Trusted Organic Food Store</div>
            <div className="text-muted-foreground w-full max-w-xl text-pretty text-base font-normal">
              Pellentesque a ante vulputate leo porttitor luctus sed eget eros. Nulla et rhoncus neque. Duis non diam
              eget est luctus tincidunt a a mi. Nulla eu eros consequat tortor tincidunt feugiat.
            </div>

            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              <div className="flex items-center gap-2.5">
                <div className="bg-primary-foreground inline-flex size-16 shrink-0 items-center justify-center whitespace-nowrap rounded-full outline-none">
                  <LeafIcon className="text-primary pointer-events-none size-8 shrink-0 stroke-1" />
                </div>

                <div className="flex flex-col gap-px">
                  <div className="font-medium">100% Organic food</div>
                  <div className="text-muted-foreground text-sm">100% healthy & Fresh food.</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="bg-primary-foreground inline-flex size-16 shrink-0 items-center justify-center whitespace-nowrap rounded-full outline-none">
                  <HeadsetIcon className="text-primary pointer-events-none size-8 shrink-0 stroke-1" />
                </div>

                <div className="flex flex-col gap-px">
                  <div className="font-medium">Great Support 24/7</div>
                  <div className="text-muted-foreground text-sm">Instant access to Contact</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="bg-primary-foreground inline-flex size-16 shrink-0 items-center justify-center whitespace-nowrap rounded-full outline-none">
                  <SparklesIcon className="text-primary pointer-events-none size-8 shrink-0 stroke-1" />
                </div>

                <div className="flex flex-col gap-px">
                  <div className="font-medium">Customer Feedback</div>
                  <div className="text-muted-foreground text-sm">Our happy customer</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="bg-primary-foreground inline-flex size-16 shrink-0 items-center justify-center whitespace-nowrap rounded-full outline-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-handbag-icon lucide-handbag text-primary pointer-events-none size-8 shrink-0 stroke-1"
                  >
                    <path d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z" />
                    <path d="M8 11V6a4 4 0 0 1 8 0v5" />
                  </svg>
                </div>

                <div className="flex flex-col gap-px">
                  <div className="font-medium">100% Secure Payment</div>
                  <div className="text-muted-foreground text-sm">We ensure your money is save</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="bg-primary-foreground inline-flex size-16 shrink-0 items-center justify-center whitespace-nowrap rounded-full outline-none">
                  <TruckIcon className="text-primary pointer-events-none size-8 shrink-0 stroke-1" />
                </div>

                <div className="flex flex-col gap-px">
                  <div className="font-medium">Free Shipping</div>
                  <div className="text-muted-foreground text-sm">Free shipping with discount</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="bg-primary-foreground inline-flex size-16 shrink-0 items-center justify-center whitespace-nowrap rounded-full outline-none">
                  <PackageIcon className="text-primary pointer-events-none size-8 shrink-0 stroke-1" />
                </div>

                <div className="flex flex-col gap-px">
                  <div className="font-medium">100% Organic Food</div>
                  <div className="text-muted-foreground text-sm">100% healthy & Fresh food.</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </ContainerWrapper>

      <ContainerWrapper className="py-20 pb-0">
        <Container className="flex items-center gap-5">
          <div className="flex flex-col gap-4 md:basis-1/2">
            <div className="w-full max-w-md text-pretty text-5xl font-semibold">
              We Delivered, You Enjoy Your Order.
            </div>
            <div className="text-muted-foreground w-full max-w-xl text-pretty text-base font-normal">
              Ut suscipit egestas suscipit. Sed posuere pellentesque nunc, ultrices consectetur velit dapibus eu. Mauris
              sollicitudin dignissim diam, ac mattis eros accumsan rhoncus. Curabitur auctor bibendum nunc eget
              elementum.
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5">
                <div className="text-primary bg-primary-foreground inline-flex size-6 shrink-0 items-center justify-center rounded-full">
                  <CheckIcon className="size-4" />
                </div>

                <div className="text-muted-foreground">Sed in metus pellentesque.</div>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="text-primary bg-primary-foreground inline-flex size-6 shrink-0 items-center justify-center rounded-full">
                  <CheckIcon className="size-4" />
                </div>

                <div className="text-muted-foreground">Fusce et ex commodo, aliquam nulla efficitur, tempus lorem.</div>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="text-primary bg-primary-foreground inline-flex size-6 shrink-0 items-center justify-center rounded-full">
                  <CheckIcon className="size-4" />
                </div>

                <div className="text-muted-foreground">Maecenas ut nunc fringilla erat varius.</div>
              </div>
            </div>

            <Button className="w-fit rounded-full">
              <span>Shop Now</span>
              <ArrowRightIcon />
            </Button>
          </div>

          <picture className="md:basis-1/2">
            <img src="/fast-and-fresh-delivery.png" alt="Fast & Fresh Delivery" width={895} height={606} />
          </picture>
        </Container>
      </ContainerWrapper>

      <ContainerWrapper className="bg-muted/30 py-20">
        <Container className="flex flex-col items-center gap-5">
          <div className="w-full max-w-md text-pretty text-5xl font-semibold">Our Awesome Team</div>
          <div className="text-muted-foreground w-full max-w-xl text-pretty text-center text-base font-normal">
            Pellentesque a ante vulputate leo porttitor luctus sed eget eros. Nulla et rhoncus neque. Duis non diam eget
            est luctus tincidunt a a mi.
          </div>

          <Carousel>
            <CarouselContent>
              <CarouselItem className="md:basis-1/4">
                <Card className="gap-2.5 py-0 pb-2.5">
                  <picture>
                    <img src="/staff-01.png" alt="Jenny Wilson" width={312} height={280} />
                  </picture>

                  <CardHeader className="px-2.5">
                    <CardTitle>Jenny Wilson</CardTitle>
                    <CardDescription>Ceo & Founder</CardDescription>
                  </CardHeader>
                </Card>
              </CarouselItem>

              <CarouselItem className="md:basis-1/4">
                <Card className="gap-2.5 py-0 pb-2.5">
                  <picture>
                    <img src="/staff-02.png" alt="Jane Cooper" width={312} height={280} />
                  </picture>

                  <CardHeader className="px-2.5">
                    <CardTitle>Jane Cooper</CardTitle>
                    <CardDescription>Worker</CardDescription>
                  </CardHeader>
                </Card>
              </CarouselItem>

              <CarouselItem className="md:basis-1/4">
                <Card className="gap-2.5 py-0 pb-2.5">
                  <picture>
                    <img src="/staff-03.png" alt="Cody Fisher" width={312} height={280} />
                  </picture>

                  <CardHeader className="px-2.5">
                    <CardTitle>Cody Fisher</CardTitle>
                    <CardDescription>Security Guard</CardDescription>
                  </CardHeader>
                </Card>
              </CarouselItem>

              <CarouselItem className="md:basis-1/4">
                <Card className="gap-2.5 py-0 pb-2.5">
                  <picture>
                    <img src="/staff-04.png" alt="Robert Fox" width={312} height={280} />
                  </picture>

                  <CardHeader className="px-2.5">
                    <CardTitle>Robert Fox</CardTitle>
                    <CardDescription>Senior Farmer Manager</CardDescription>
                  </CardHeader>
                </Card>
              </CarouselItem>
            </CarouselContent>
            <CarouselNext />
            <CarouselPrevious />
          </Carousel>
        </Container>
      </ContainerWrapper>

      <WcsSection className="bg-muted py-20" />
      <LogoCloudSection className="pb-20" />
    </>
  )
}
