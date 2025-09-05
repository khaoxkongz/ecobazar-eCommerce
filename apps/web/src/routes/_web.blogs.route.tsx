import { createFileRoute, Outlet } from "@tanstack/react-router"

export const Route = createFileRoute("/_web/blogs")({
  beforeLoad: () => ({ getTitle: () => "Blogs" }),
  component: RouteComponent,
})

function RouteComponent() {
  return <Outlet />
}
