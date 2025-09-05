import { columns } from "@/components/columns"
import { DataTable } from "@/components/data-table"
import { createFileRoute } from "@tanstack/react-router"
import { recentOrders } from "./_web.accounts.order-histories.route"

export const Route = createFileRoute("/_web/accounts/order-histories/")({
  beforeLoad: () => ({ getTitle: () => "Order History" }),
  loader: () => ({ recentOrders }),
  component: RouteComponent,
})

function RouteComponent() {
  const { recentOrders } = Route.useLoaderData()

  return <DataTable columns={columns} data={recentOrders} />
}
