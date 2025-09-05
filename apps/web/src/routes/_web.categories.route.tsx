import { createFileRoute, Outlet } from "@tanstack/react-router"

export const Route = createFileRoute("/_web/categories")({
  beforeLoad: () => ({ getTitle: () => "Categories" }),
  component: RouteComponent,
})

function RouteComponent() {
  return <Outlet />
}
