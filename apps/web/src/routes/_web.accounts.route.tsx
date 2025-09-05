import { Container, ContainerWrapper } from "@/components/container"
import { createFileRoute, Link, Outlet } from "@tanstack/react-router"
import { HeartIcon, LayoutDashboardIcon, LogOutIcon, RefreshCcwIcon, SettingsIcon } from "lucide-react"

export const Route = createFileRoute("/_web/accounts")({
  beforeLoad: () => ({ getTitle: () => "Accounts" }),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <ContainerWrapper className="py-10">
      <Container className="grid grid-cols-1 gap-5 md:grid-cols-4">
        <div className="bg-background flex h-fit flex-col gap-4 rounded-lg border py-4">
          <div className="px-4 text-xl font-medium">Navigation</div>

          <nav>
            <ul className="text-muted-foreground flex flex-col break-words">
              <li>
                <Link
                  to="/accounts/dashboard"
                  className="relative inline-flex w-full items-center gap-1.5 px-2.5 py-2.5"
                  activeProps={{ className: "border-primary bg-muted border-l-4" }}
                >
                  <LayoutDashboardIcon className="hover:text-foreground pointer-events-none size-5 shrink-0 transition-colors" />
                  <span className="hover:text-foreground w-full transition-colors">Dashboard</span>
                </Link>
              </li>

              <li>
                <Link
                  to="/accounts/order-histories"
                  className="relative inline-flex w-full items-center gap-1.5 px-2.5 py-2.5"
                  activeProps={{ className: "border-primary bg-muted border-l-4" }}
                >
                  <RefreshCcwIcon className="hover:text-foreground pointer-events-none size-5 shrink-0 transition-colors" />
                  <span className="hover:text-foreground w-full transition-colors">Order History</span>
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  className="relative inline-flex w-full items-center gap-1.5 px-2.5 py-2.5"
                  activeProps={{ className: "border-primary bg-muted border-l-4" }}
                >
                  <HeartIcon className="hover:text-foreground pointer-events-none size-5 shrink-0 transition-colors" />
                  <span className="hover:text-foreground w-full transition-colors">Wishlist</span>
                </Link>
              </li>

              <li>
                <Link
                  to="/shopping-cart"
                  className="relative inline-flex w-full items-center gap-1.5 px-2.5 py-2.5"
                  activeProps={{ className: "border-primary bg-muted border-l-4" }}
                >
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
                    className="lucide lucide-handbag-icon lucide-handbag hover:text-foreground pointer-events-none size-5 shrink-0 transition-colors"
                  >
                    <path d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z" />
                    <path d="M8 11V6a4 4 0 0 1 8 0v5" />
                  </svg>
                  <span className="hover:text-foreground w-full transition-colors">Shopping Cart</span>
                </Link>
              </li>

              <li>
                <Link
                  to="/accounts/settings"
                  className="relative inline-flex w-full items-center gap-1.5 px-2.5 py-2.5"
                  activeProps={{ className: "border-primary bg-muted border-l-4" }}
                >
                  <SettingsIcon className="hover:text-foreground pointer-events-none size-5 shrink-0 transition-colors" />
                  <span className="hover:text-foreground w-full transition-colors">Settings</span>
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="relative inline-flex w-full items-center gap-1.5 px-2.5 py-2.5"
                  activeProps={{ className: "border-primary bg-muted border-l-4" }}
                >
                  <LogOutIcon className="hover:text-foreground pointer-events-none size-5 shrink-0 transition-colors" />
                  <span className="hover:text-foreground w-full transition-colors">Log-out</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <Outlet />
      </Container>
    </ContainerWrapper>
  )
}
