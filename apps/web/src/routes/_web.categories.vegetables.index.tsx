import { Container, ContainerWrapper } from "@/components/container"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { ProductCard } from "@/modules/web/components/product-card"

import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRightIcon, XIcon } from "lucide-react"
import { vetgetables } from "./_web.categories.vegetables.route"

export const Route = createFileRoute("/_web/categories/vegetables/")({
  beforeLoad: () => ({ getTitle: () => "Vetgetables" }),
  loader: () => ({ vetgetables }),
  component: RouteComponent,
  head: () => ({ meta: [{ title: "Vetgetables | Ecobazar eCommerce" }] }),
})

function RouteComponent() {
  const { vetgetables } = Route.useLoaderData()

  return (
    <div className="flex flex-1 flex-col gap-10 py-10">
      <ContainerWrapper>
        <Container>
          <section className="theme-container rounded-lg bg-[url(/background-discount-bannar.png)] bg-cover bg-center bg-no-repeat px-10 py-16">
            <div className="flex items-start gap-10">
              <div className="text-primary-foreground flex flex-col gap-5">
                <div>
                  <div className="font-medium uppercase">Best Deals</div>
                  <div className="text-4xl font-semibold">Sale of the Month</div>
                </div>

                <div className="flex gap-2.5">
                  <div className="flex flex-col text-xl">
                    <div className="text-primary text-2xl font-medium">00</div>
                    <div className="text-xs uppercase">Days</div>
                  </div>

                  <div className="text-muted-foreground text-xl font-medium">:</div>

                  <div className="flex flex-col text-xl">
                    <div className="text-primary text-2xl font-medium">02</div>
                    <div className="text-xs uppercase">Hours</div>
                  </div>

                  <div className="text-muted-foreground text-xl font-medium">:</div>

                  <div className="flex flex-col text-xl">
                    <div className="text-primary text-2xl font-medium">18</div>
                    <div className="text-xs uppercase">Mins</div>
                  </div>

                  <div className="text-muted-foreground text-xl font-medium">:</div>

                  <div className="flex flex-col text-xl">
                    <div className="text-primary text-2xl font-medium">46</div>
                    <div className="text-xs uppercase">Secs</div>
                  </div>
                </div>

                <Link to="/" className={cn(buttonVariants({ size: "lg" }), "w-fit rounded-full has-[>svg]:px-8")}>
                  <span>Shop Now</span>
                  <ArrowRightIcon />
                </Link>
              </div>

              <Button size="icon" className="inline-flex size-24 flex-col gap-px rounded-full">
                <span className="block text-2xl">56%</span>
                <span className="block">OFF</span>
              </Button>
            </div>
          </section>
        </Container>
      </ContainerWrapper>

      <ContainerWrapper>
        <Container>
          <section className="theme-container flex justify-between">
            <div className="grid grid-cols-3 gap-4">
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-4">
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </section>
        </Container>
      </ContainerWrapper>

      <ContainerWrapper className="border py-4">
        <Container>
          <div className="theme-container flex justify-between">
            <div className="flex items-center gap-2.5">
              <div className="text-muted-foreground">Active Filters:</div>

              <div className="flex items-center gap-1.5 [&_svg]:size-4">
                <div className="font-medium">Wing Chair</div>
                <XIcon className="text-muted-foreground" />
              </div>

              <div className="flex items-center gap-1.5 [&_svg]:size-4">
                <div className="font-medium">Min $300 - Max 500</div>
                <XIcon className="text-muted-foreground" />
              </div>
            </div>

            <div>2,547 Results found.</div>
          </div>
        </Container>
      </ContainerWrapper>

      <ContainerWrapper>
        <Container>
          <section className="theme-container space-y-6">
            <div className="grid grid-cols-4 gap-4">
              {vetgetables.map((vetgetable) => (
                <ProductCard
                  key={vetgetable.id}
                  product={{
                    id: vetgetable.id,
                    title: vetgetable.title,
                    description: "",
                    price: vetgetable.price,
                    isOutOfStock: vetgetable.isOutOfStock,
                    isDiscount: vetgetable.isDiscounted,
                    discountPrice: vetgetable.discountPrice,
                    img: vetgetable.img,
                  }}
                />
              ))}
            </div>

            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink
                    href="#"
                    className="hover:bg-primary-foreground bg-primary text-secondary rounded-full"
                  >
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" className="hover:bg-primary-foreground rounded-full">
                    2
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" className="hover:bg-primary-foreground rounded-full">
                    3
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" className="hover:bg-primary-foreground rounded-full">
                    4
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" className="hover:bg-primary-foreground rounded-full">
                    5
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" className="hover:bg-primary-foreground rounded-full">
                    21
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </section>
        </Container>
      </ContainerWrapper>
    </div>
  )
}
