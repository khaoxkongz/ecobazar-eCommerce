import { createFileRoute, Outlet } from "@tanstack/react-router"

export const Route = createFileRoute("/_web/shopping-cart")({
  beforeLoad: () => ({ getTitle: () => "My Shopping Cart" }),
  component: RouteComponent,
})

function RouteComponent() {
  return <Outlet />
}
