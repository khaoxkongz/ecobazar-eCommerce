import { CartDrawer } from "@/components/cart-drawer"
import { Container, ContainerWrapper } from "@/components/container"
import { Icons } from "@/components/icons"
import { ThemeProvider } from "@/components/theme-provider"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Toaster } from "@/components/ui/sonner"
import { CartStore } from "@/hooks/use-cart-store"
import { FavoritesProvider } from "@/hooks/use-favorites-store"
import { cn } from "@/lib/utils"
import type { trpc } from "@/utils/trpc"

import { SiteFooter } from "@/modules/web/components/site-footer"
import { SiteHeaderSecondary } from "@/modules/web/components/site-header"

import type { QueryClient } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { HeadContent, Link, Outlet, createRootRouteWithContext } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"
import { HomeIcon } from "lucide-react"

import "../index.css"

export interface RouterAppContext {
  trpc: typeof trpc
  queryClient: QueryClient
  getTitle: () => string
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  component: RootComponent,
  head: () => ({
    meta: [
      { title: "Ecobazar eCommerce" },
      { name: "description", content: "Ecobazar eCommerce is a web application" },
    ],
    links: [{ rel: "icon", href: "/favicon.ico" }],
  }),
  notFoundComponent: NotFoundComponent,
})

function NotFoundComponent() {
  return (
    <div className="flex flex-1 flex-col">
      <ContainerWrapper className="bg-[url(/background-breadcrumbs.png)] bg-cover bg-center bg-no-repeat py-6">
        <Container>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink className="text-muted hover:text-muted-foreground" asChild>
                  <Link to="/" className="[&_svg]:size-4">
                    <HomeIcon />
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-primary font-medium">404 Error Page</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Container>
      </ContainerWrapper>

      <ContainerWrapper className="py-6">
        <Container className="flex flex-col items-center justify-center gap-4">
          <picture>
            <img src="/not-found-Illustration.png" alt="Not Found Illustration" width={582} height={354} />
          </picture>

          <div className="flex flex-1 flex-col items-center gap-5">
            <div className="text-xl font-semibold">Oops! page not found</div>
            <div className="w-full max-w-2xl text-center">
              Ut consequat ac tortor eu vehicula. Aenean accumsan purus eros. Maecenas sagittis tortor at metus mollis
            </div>

            <Link to="/" className={cn(buttonVariants())}>
              Back to Home
            </Link>
          </div>
        </Container>
      </ContainerWrapper>

      <ContainerWrapper className="bg-secondary py-10">
        <Container className="theme-container grid grid-cols-3">
          <div className="flex justify-between">
            <div className="flex flex-col gap-px">
              <div className="text-2xl font-medium">Subcribe our Newsletter</div>
              <div className="text-muted-foreground max-w-sm">
                Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna.
              </div>
            </div>
          </div>

          <div className="col-span-2 flex items-center justify-end gap-4">
            <div className="relative">
              <Input placeholder="Your email address" className="w-lg h-12" />
              <Button className="absolute inset-y-0 end-0 h-12 w-auto">Subscribe</Button>
            </div>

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
        </Container>
      </ContainerWrapper>
    </div>
  )
}

function RootComponent() {
  return (
    <>
      <HeadContent />
      <ThemeProvider attribute="class" storageKey="vite-ui-theme" defaultTheme="light" disableTransitionOnChange>
        <CartStore>
          <FavoritesProvider>
            <div className="text-foreground group/body font-urbanist overscroll-none antialiased [--header-height:calc(var(--spacing)*14)]">
              <div className="bg-background relative z-10 flex min-h-svh flex-col">
                <SiteHeaderSecondary />

                <main className="flex flex-1 flex-col">
                  <Outlet />
                </main>

                <SiteFooter />
              </div>
            </div>
            <CartDrawer />
            <Toaster richColors position="top-center" />
          </FavoritesProvider>
        </CartStore>
      </ThemeProvider>
      <TanStackRouterDevtools position="bottom-left" />
      <ReactQueryDevtools position="bottom" buttonPosition="bottom-right" />
    </>
  )
}
