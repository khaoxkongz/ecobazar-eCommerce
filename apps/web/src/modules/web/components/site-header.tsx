import { Container, ContainerWrapper } from "@/components/container"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { useCart } from "@/hooks/use-cart-store"
import { useFavorites } from "@/hooks/use-favorites-store"
import { cn } from "@/lib/utils"

import { Link, type LinkOptions } from "@tanstack/react-router"
import {
  ChevronDownIcon,
  HeartIcon,
  MapPinIcon,
  PhoneIcon,
  SearchIcon,
  ShoppingBasket,
  SproutIcon,
  UserRoundIcon,
} from "lucide-react"
import { Slot as SlotPrimitive } from "radix-ui"
import * as React from "react"

function MainNav({ ...props }: React.ComponentProps<"nav">) {
  return <nav {...props} />
}

function MainList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      className={cn(
        "text-muted-foreground flex flex-wrap items-center gap-1.5 break-words text-sm sm:gap-2.5",
        className
      )}
      {...props}
    />
  )
}

function MainItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li className={cn("inline-flex items-center gap-1.5", className)} {...props} />
}

function MainLink({
  asChild = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? SlotPrimitive.Slot : "a"

  return <Comp className={cn("hover:text-foreground transition-colors", className)} {...props} />
}

function SiteHeader() {
  const { setOpen } = useCart()

  return (
    <>
      <div className="bg-primary-foreground py-px">
        <div className="container flex items-center justify-between">
          <div className="flex items-center text-sm [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:translate-y-0">
            <MapPinIcon className="stroke-1" />
            <span>Store Location: Lincoln- 344, Illinois, Chicago, USA</span>
          </div>

          <div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="link" className="text-primary-foreground">
                  <span>EN</span>
                  <ChevronDownIcon className="-me-1 opacity-60" size={16} aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-(--radix-dropdown-menu-trigger-width)">
                <DropdownMenuItem>EN</DropdownMenuItem>
                <DropdownMenuItem>TH</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
      <div className="container-wrapper">
        <div className="container overflow-hidden">
          <header className="flex items-center justify-between py-4">
            <MainNav>
              <MainList>
                <MainItem>
                  <MainLink href="/">Home</MainLink>
                </MainItem>
                <MainItem>
                  <MainLink href="/vegetables">Shop</MainLink>
                </MainItem>
                <MainItem>
                  <MainLink>Pages</MainLink>
                </MainItem>
                <MainItem>
                  <MainLink>Blog</MainLink>
                </MainItem>
                <MainItem>
                  <MainLink href="/about-us">About Us</MainLink>
                </MainItem>
              </MainList>
            </MainNav>

            <Link to="/" className="text-3xl font-medium leading-tight">
              Echobazar
            </Link>

            <div className="flex items-center gap-2">
              <div className="flex shrink-0 items-center gap-2 [&_svg]:size-4 [&_svg]:shrink-0">
                <PhoneIcon />
                <p>(219) 555-0114</p>
              </div>

              <div>
                <Button size="icon" variant="ghost" className="rounded-full">
                  <SearchIcon className="size-4" />
                </Button>

                <Button size="icon" variant="ghost" className="rounded-full">
                  <HeartIcon className="size-4" />
                </Button>

                <Button size="icon" variant="ghost" className="rounded-full" onClick={() => setOpen(true)}>
                  <ShoppingBasket className="size-4" />
                </Button>

                <Button size="icon" variant="ghost" className="rounded-full">
                  <UserRoundIcon className="size-4" />
                </Button>
              </div>
            </div>
          </header>
        </div>
      </div>
    </>
  )
}

const items: {
  id: string
  title: string
  linkOptions: LinkOptions
}[] = [
  {
    id: "NAV-00001",
    title: "Home",
    linkOptions: {
      to: "/",
    },
  },
  {
    id: "NAV-00002",
    title: "Shop",
    linkOptions: {
      to: "/categories/vegetables",
    },
  },
  {
    id: "NAV-00003",
    title: "Pages",
    linkOptions: {
      to: "/",
    },
  },
  {
    id: "NAV-00004",
    title: "Blogs",
    linkOptions: {
      to: "/blogs",
    },
  },
  {
    id: "NAV-00005",
    title: "About Us",
    linkOptions: {
      to: "/about-us",
    },
  },
  {
    id: "NAV-00006",
    title: "Contact Us",
    linkOptions: {
      to: "/contact-us",
    },
  },
]

function SiteHeaderSecondary() {
  const { carts, setOpen } = useCart()
  const { favorites } = useFavorites()

  const [favoriteItems, setFavoriteItems] = React.useState(0)
  const [cartItems, setCartItems] = React.useState(0)
  const [totalCartPrice, setTotalCartPrice] = React.useState(0)

  React.useMemo(() => setFavoriteItems(favorites.length), [favorites])
  React.useMemo(() => setCartItems(carts.length), [carts])

  React.useMemo(() => {
    const total = carts.reduce((acc, cur) => acc + cur.price * cur.quantity, 0)
    setTotalCartPrice(total)
  }, [carts])

  return (
    <header className="bg-background border-b">
      <ContainerWrapper className="bg-secondary-foreground text-muted-foreground text-sm font-normal">
        <Container>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-px py-1.5 [&_svg]:size-4 [&_svg]:stroke-1">
              <MapPinIcon />
              <div>Store Location: Lincoln- 344, Illinois, Chicago, USA</div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-px py-1.5 [&_svg]:size-4 [&_svg]:stroke-1">
                <div>Eng</div>
                <ChevronDownIcon />
              </div>

              <div className="flex items-center gap-px py-1.5 [&_svg]:size-4 [&_svg]:stroke-1">
                <div>THB</div>
                <ChevronDownIcon />
              </div>

              <div>|</div>

              <div>Sign In / Sign Up</div>
            </div>
          </div>
        </Container>
      </ContainerWrapper>

      <ContainerWrapper className="border-b py-6">
        <Container className="flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex shrink-0 items-center gap-1.5 text-3xl font-medium leading-tight">
            <SproutIcon className="text-primary pointer-events-none size-8 shrink-0 stroke-1" />
            <span>Echobazar</span>
          </Link>

          <div className="relative hidden max-w-xl flex-1 md:block">
            <SearchIcon
              className={cn(
                "text-muted-foreground size-4",
                "absolute inset-y-0",
                "left-2 start-0 top-2 translate-y-0.5"
              )}
            />
            <Input placeholder="Search..." className="pl-8" />
            <Button className="absolute inset-y-0 end-0 rounded-l-none">Search</Button>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/wishlist"
              className={cn(
                buttonVariants({ size: "icon", variant: "ghost" }),
                "relative rounded-full [&_svg:not([class*='size-'])]:size-6 [&_svg:not([class*='size-'])]:stroke-1"
              )}
            >
              <HeartIcon className={cn({ "fill-current text-rose-500": favoriteItems > 0 })} />
              {favoriteItems > 0 ? (
                <Badge className="absolute right-0 top-0 size-4 rounded-full px-0 py-0">{favoriteItems}</Badge>
              ) : null}
            </Link>

            <div className="text-muted-foreground">|</div>

            <div className="flex items-center gap-px">
              <Button
                size="icon"
                variant="ghost"
                className="relative rounded-full [&_svg:not([class*='size-'])]:size-6 [&_svg:not([class*='size-'])]:stroke-1"
                onClick={() => setOpen(true)}
              >
                <ShoppingBasket />
                {cartItems > 0 ? (
                  <Badge className="absolute right-0 top-0 size-4 rounded-full px-0 py-0">{cartItems}</Badge>
                ) : null}
              </Button>

              <div className="hidden flex-col items-start justify-start text-xs md:flex">
                <div>Shopping cart:</div>
                <div>{totalCartPrice} THB</div>
              </div>
            </div>
          </div>
        </Container>
      </ContainerWrapper>

      <ContainerWrapper className="py-4">
        <Container className="text-muted-foreground flex items-center justify-between">
          <MainNav>
            <MainList>
              {items.map((item) => (
                <MainItem key={item.id}>
                  <MainLink asChild>
                    <Link to={item.linkOptions.to} activeProps={{ className: "text-foreground" }}>
                      {item.title}
                    </Link>
                  </MainLink>
                </MainItem>
              ))}
            </MainList>
          </MainNav>

          <div className="flex items-center gap-1.5">
            <PhoneIcon className="size-4 stroke-2" />
            <div>(219) 555-0114</div>
          </div>
        </Container>
      </ContainerWrapper>
    </header>
  )
}

export { SiteHeaderSecondary }
