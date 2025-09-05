import { Container, ContainerWrapper } from "@/components/container"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

import { createFileRoute, Link } from "@tanstack/react-router"
import {
  ArrowRightIcon,
  Calendar1Icon,
  MessageSquareIcon,
  SearchIcon,
  Settings2Icon,
  TagIcon,
  UserRoundIcon,
} from "lucide-react"

export const Route = createFileRoute("/_web/blogs/")({
  beforeLoad: () => ({ getTitle: () => "Blogs" }),
  component: RouteComponent,
  head: () => ({ meta: [{ title: "Blogs | Ecobazar eCommerce" }] }),
})

function RouteComponent() {
  return (
    <ContainerWrapper className="py-4">
      <Container className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 border-b pb-4">
            <Button className="w-fit rounded-full">
              <span>Filters</span>
              <Settings2Icon />
            </Button>

            <div className="relative">
              <Input placeholder="Search..." className="pl-7" />
              <SearchIcon className="absolute left-2 top-2 size-4 translate-y-0.5 stroke-1" />
            </div>
          </div>

          <div className="flex flex-col gap-4 border-b pb-4">
            <div className="font-medium">Top Categories</div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Fresh Fruit</div>

                <div className="text-muted-foreground">(134)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Vegetables</div>

                <div className="text-muted-foreground">(150)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Cooking</div>

                <div className="text-muted-foreground">(54)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Snacks</div>

                <div className="text-muted-foreground">(47)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Beverages</div>

                <div className="text-muted-foreground">(43)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Beauty & Health</div>

                <div className="text-muted-foreground">(38)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Bread & Bakery</div>

                <div className="text-muted-foreground">(15)</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-b pb-4">
            <div className="font-medium">Popular Tag</div>

            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Healthy
              </Badge>
              <Badge variant="default" className="rounded-full px-2 py-1">
                Low fat
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Vegetarian
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Bread
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Kid foods
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Vitamins
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Snacks
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Tiffin
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Meat
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Launch
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Dinner
              </Badge>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-b pb-4">
            <div className="font-medium">Our Gallery</div>

            <div className="grid grid-cols-4 gap-2.5">
              <picture>
                <img src="/gallery-01.png" alt="Gallery 01" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-02.png" alt="Gallery 02" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-03.png" alt="Gallery 03" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-04.png" alt="Gallery 04" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-05.png" alt="Gallery 05" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-06.png" alt="Gallery 06" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-07.png" alt="Gallery 07" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-08.png" alt="Gallery 08" width={100} height={100} />
              </picture>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="font-medium">Recently Added</div>

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5 text-sm font-normal">
                <picture>
                  <img src="" alt="" width={100} height={77} />
                </picture>

                <div className="flex flex-1 flex-col gap-1">
                  <div className="font-medium">Curabitur porttitor orci eget nequ accumsan.</div>

                  <div className="mt-auto flex items-center gap-1.5">
                    <Calendar1Icon className="text-primary pointer-events-auto size-4 shrink-0 stroke-1" />
                    <span className="text-muted-foreground text-xs">Apr 25, 2021</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-sm font-normal">
                <picture>
                  <img src="" alt="" width={100} height={77} />
                </picture>

                <div className="flex flex-1 flex-col gap-1">
                  <div className="font-medium">Curabitur porttitor orci eget nequ accumsan.</div>

                  <div className="mt-auto flex items-center gap-1.5">
                    <Calendar1Icon className="text-primary pointer-events-auto size-4 shrink-0 stroke-1" />
                    <span className="text-muted-foreground text-xs">Apr 25, 2021</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-sm font-normal">
                <picture>
                  <img src="" alt="" width={100} height={77} />
                </picture>

                <div className="flex flex-1 flex-col gap-1">
                  <div className="font-medium">Curabitur porttitor orci eget nequ accumsan.</div>

                  <div className="mt-auto flex items-center gap-1.5">
                    <Calendar1Icon className="text-primary pointer-events-auto size-4 shrink-0 stroke-1" />
                    <span className="text-muted-foreground text-xs">Apr 25, 2021</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 md:col-span-2 md:grid-cols-2">
          <div className="flex items-center justify-between gap-2.5 md:col-span-2">
            <div className="flex items-center gap-1.5">
              <div>Sort by:</div>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select a fruit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Fruits</SelectLabel>
                    <SelectItem value="apple">Apple</SelectItem>
                    <SelectItem value="banana">Banana</SelectItem>
                    <SelectItem value="blueberry">Blueberry</SelectItem>
                    <SelectItem value="grapes">Grapes</SelectItem>
                    <SelectItem value="pineapple">Pineapple</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-px">
              <div className="font-medium">52</div>
              <div className="text-muted-foreground">Results Found</div>
            </div>
          </div>

          <div className="shadow-xs bg-card relative overflow-hidden rounded-lg border transition-all">
            <picture className="relative size-full">
              <img src="/blog-left-picture.png" alt="Blog Left Picture" width={424} height={324} />

              <Badge variant="secondary" className="absolute bottom-2 left-2">
                <div className="flex flex-col gap-px">
                  <div className="text-base">18</div>
                  <div className="text-muted-foreground">Nov</div>
                </div>
              </Badge>
            </picture>

            <div className="flex flex-col gap-2.5 px-4 py-6">
              <div className="flex gap-4">
                <Badge variant="outline">
                  <TagIcon />
                  Food
                </Badge>
                <Badge variant="outline">
                  <UserRoundIcon />
                  By Admin
                </Badge>
                <Badge variant="outline">
                  <MessageSquareIcon />
                  65 Comments
                </Badge>
              </div>

              <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

              <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                <span>Read More</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div className="shadow-xs bg-card overflow-hidden rounded-lg border transition-all">
            <picture className="relative size-full">
              <img src="/blog-center-picture.png" alt="Blog Center Picture" width={424} height={324} />

              <Badge variant="secondary" className="absolute bottom-2 left-2">
                <div className="flex flex-col gap-px">
                  <div className="text-base">23</div>
                  <div className="text-muted-foreground">Jan</div>
                </div>
              </Badge>
            </picture>

            <div className="flex flex-col gap-2.5 px-4 py-6">
              <div className="flex gap-4">
                <Badge variant="outline">
                  <TagIcon />
                  Food
                </Badge>
                <Badge variant="outline">
                  <UserRoundIcon />
                  By Admin
                </Badge>
                <Badge variant="outline">
                  <MessageSquareIcon />
                  65 Comments
                </Badge>
              </div>

              <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

              <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                <span>Read More</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div className="shadow-xs bg-card overflow-hidden rounded-lg border transition-all">
            <picture className="relative size-full">
              <img src="/blog-right-picture.png" alt="Blog Right Picture" width={424} height={324} />

              <Badge variant="secondary" className="absolute bottom-2 left-2">
                <div className="flex flex-col gap-px">
                  <div className="text-base">18</div>
                  <div className="text-muted-foreground">Nov</div>
                </div>
              </Badge>
            </picture>

            <div className="flex flex-col gap-2.5 px-4 py-6">
              <div className="flex gap-4">
                <Badge variant="outline">
                  <TagIcon />
                  Food
                </Badge>
                <Badge variant="outline">
                  <UserRoundIcon />
                  By Admin
                </Badge>
                <Badge variant="outline">
                  <MessageSquareIcon />
                  65 Comments
                </Badge>
              </div>

              <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

              <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                <span>Read More</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div className="shadow-xs bg-card relative overflow-hidden rounded-lg border transition-all">
            <picture className="relative size-full">
              <img src="/blog-left-picture.png" alt="Blog Left Picture" width={424} height={324} />

              <Badge variant="secondary" className="absolute bottom-2 left-2">
                <div className="flex flex-col gap-px">
                  <div className="text-base">18</div>
                  <div className="text-muted-foreground">Nov</div>
                </div>
              </Badge>
            </picture>

            <div className="flex flex-col gap-2.5 px-4 py-6">
              <div className="flex gap-4">
                <Badge variant="outline">
                  <TagIcon />
                  Food
                </Badge>
                <Badge variant="outline">
                  <UserRoundIcon />
                  By Admin
                </Badge>
                <Badge variant="outline">
                  <MessageSquareIcon />
                  65 Comments
                </Badge>
              </div>

              <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

              <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                <span>Read More</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div className="shadow-xs bg-card overflow-hidden rounded-lg border transition-all">
            <picture className="relative size-full">
              <img src="/blog-center-picture.png" alt="Blog Center Picture" width={424} height={324} />

              <Badge variant="secondary" className="absolute bottom-2 left-2">
                <div className="flex flex-col gap-px">
                  <div className="text-base">23</div>
                  <div className="text-muted-foreground">Jan</div>
                </div>
              </Badge>
            </picture>

            <div className="flex flex-col gap-2.5 px-4 py-6">
              <div className="flex gap-4">
                <Badge variant="outline">
                  <TagIcon />
                  Food
                </Badge>
                <Badge variant="outline">
                  <UserRoundIcon />
                  By Admin
                </Badge>
                <Badge variant="outline">
                  <MessageSquareIcon />
                  65 Comments
                </Badge>
              </div>

              <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

              <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                <span>Read More</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div className="shadow-xs bg-card overflow-hidden rounded-lg border transition-all">
            <picture className="relative size-full">
              <img src="/blog-right-picture.png" alt="Blog Right Picture" width={424} height={324} />

              <Badge variant="secondary" className="absolute bottom-2 left-2">
                <div className="flex flex-col gap-px">
                  <div className="text-base">18</div>
                  <div className="text-muted-foreground">Nov</div>
                </div>
              </Badge>
            </picture>

            <div className="flex flex-col gap-2.5 px-4 py-6">
              <div className="flex gap-4">
                <Badge variant="outline">
                  <TagIcon />
                  Food
                </Badge>
                <Badge variant="outline">
                  <UserRoundIcon />
                  By Admin
                </Badge>
                <Badge variant="outline">
                  <MessageSquareIcon />
                  65 Comments
                </Badge>
              </div>

              <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

              <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                <span>Read More</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div className="shadow-xs bg-card relative overflow-hidden rounded-lg border transition-all">
            <picture className="relative size-full">
              <img src="/blog-left-picture.png" alt="Blog Left Picture" width={424} height={324} />

              <Badge variant="secondary" className="absolute bottom-2 left-2">
                <div className="flex flex-col gap-px">
                  <div className="text-base">18</div>
                  <div className="text-muted-foreground">Nov</div>
                </div>
              </Badge>
            </picture>

            <div className="flex flex-col gap-2.5 px-4 py-6">
              <div className="flex gap-4">
                <Badge variant="outline">
                  <TagIcon />
                  Food
                </Badge>
                <Badge variant="outline">
                  <UserRoundIcon />
                  By Admin
                </Badge>
                <Badge variant="outline">
                  <MessageSquareIcon />
                  65 Comments
                </Badge>
              </div>

              <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

              <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                <span>Read More</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div className="shadow-xs bg-card overflow-hidden rounded-lg border transition-all">
            <picture className="relative size-full">
              <img src="/blog-center-picture.png" alt="Blog Center Picture" width={424} height={324} />

              <Badge variant="secondary" className="absolute bottom-2 left-2">
                <div className="flex flex-col gap-px">
                  <div className="text-base">23</div>
                  <div className="text-muted-foreground">Jan</div>
                </div>
              </Badge>
            </picture>

            <div className="flex flex-col gap-2.5 px-4 py-6">
              <div className="flex gap-4">
                <Badge variant="outline">
                  <TagIcon />
                  Food
                </Badge>
                <Badge variant="outline">
                  <UserRoundIcon />
                  By Admin
                </Badge>
                <Badge variant="outline">
                  <MessageSquareIcon />
                  65 Comments
                </Badge>
              </div>

              <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

              <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                <span>Read More</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div className="shadow-xs bg-card overflow-hidden rounded-lg border transition-all">
            <picture className="relative size-full">
              <img src="/blog-right-picture.png" alt="Blog Right Picture" width={424} height={324} />

              <Badge variant="secondary" className="absolute bottom-2 left-2">
                <div className="flex flex-col gap-px">
                  <div className="text-base">18</div>
                  <div className="text-muted-foreground">Nov</div>
                </div>
              </Badge>
            </picture>

            <div className="flex flex-col gap-2.5 px-4 py-6">
              <div className="flex gap-4">
                <Badge variant="outline">
                  <TagIcon />
                  Food
                </Badge>
                <Badge variant="outline">
                  <UserRoundIcon />
                  By Admin
                </Badge>
                <Badge variant="outline">
                  <MessageSquareIcon />
                  65 Comments
                </Badge>
              </div>

              <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

              <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                <span>Read More</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div className="shadow-xs bg-card relative overflow-hidden rounded-lg border transition-all">
            <picture className="relative size-full">
              <img src="/blog-left-picture.png" alt="Blog Left Picture" width={424} height={324} />

              <Badge variant="secondary" className="absolute bottom-2 left-2">
                <div className="flex flex-col gap-px">
                  <div className="text-base">18</div>
                  <div className="text-muted-foreground">Nov</div>
                </div>
              </Badge>
            </picture>

            <div className="flex flex-col gap-2.5 px-4 py-6">
              <div className="flex gap-4">
                <Badge variant="outline">
                  <TagIcon />
                  Food
                </Badge>
                <Badge variant="outline">
                  <UserRoundIcon />
                  By Admin
                </Badge>
                <Badge variant="outline">
                  <MessageSquareIcon />
                  65 Comments
                </Badge>
              </div>

              <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

              <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                <span>Read More</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <Pagination className="md:col-span-2">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" className="hover:bg-primary-foreground bg-primary text-secondary rounded-full">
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
        </div>
      </Container>
    </ContainerWrapper>
  )
}
