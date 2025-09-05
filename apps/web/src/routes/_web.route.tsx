import { Container, ContainerWrapper } from "@/components/container"
import { Icons } from "@/components/icons"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router"
import { HomeIcon } from "lucide-react"
import * as React from "react"

export const Route = createFileRoute("/_web")({
  component: RouteComponent,
})

function RouteComponent() {
  const matches = useRouterState({ select: (s) => s.matches })

  const breadcrumbs = matches
    .filter((match) => match.context.getTitle)
    .map(({ pathname, context }) => {
      return {
        title: context.getTitle(),
        path: pathname,
      }
    })
    .filter((b, idx, arr) => arr.findIndex((x) => x.title === b.title) === idx)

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

              {breadcrumbs.map((c, idx) => (
                <React.Fragment key={c.path}>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    {idx === breadcrumbs.length - 1 ? (
                      <BreadcrumbPage className="text-primary font-medium">{c.title}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Link to={c.path}>{c.title}</Link>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
        </Container>
      </ContainerWrapper>

      <Outlet />

      <ContainerWrapper className="bg-muted mt-auto py-20">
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
