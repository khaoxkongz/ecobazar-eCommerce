import { Container, ContainerWrapper } from "@/components/container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { createFileRoute, Link } from "@tanstack/react-router"

export const Route = createFileRoute("/_web/not-found")({
  beforeLoad: () => ({ getTitle: () => "404 Error Page" }),
  component: RouteComponent,
  head: () => ({ meta: [{ title: "404 Error Page | Ecobazar eCommerce" }] }),
})

function RouteComponent() {
  return (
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
  )
}
