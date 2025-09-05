import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_web/accounts/dashboard")({
  beforeLoad: () => ({ getTitle: () => "Dashboard" }),
  loader: () => ({
    recentOrders: [
      {
        id: "ORD-00001",
        date: "8 Sep, 2020",
        total: 135,
        quantity: 5,
        status: "Processing",
      },
      {
        id: "ORD-00002",
        date: "24 May, 2020",
        total: 25,
        quantity: 1,
        status: "on the way",
      },
      {
        id: "ORD-00003",
        date: "22 Oct, 2020",
        total: 250,
        quantity: 4,
        status: "Completed",
      },
      {
        id: "ORD-00004",
        date: "1 Feb, 2020",
        total: 35,
        quantity: 1,
        status: "Completed",
      },
      {
        id: "ORD-00005",
        date: "21 Sep, 2020",
        total: 578,
        quantity: 13,
        status: "Completed",
      },
      {
        id: "ORD-00006",
        date: "22 Oct, 2020",
        total: 345,
        quantity: 7,
        status: "Completed",
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const { recentOrders } = Route.useLoaderData()

  return (
    <div className="grid grid-cols-1 gap-5 md:col-span-3 md:grid-cols-2">
      <Card>
        <Avatar className="mx-auto size-32">
          <AvatarImage />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>

        <CardHeader className="items-center justify-items-center">
          <CardTitle>Dianne Russell</CardTitle>
          <CardDescription>Customer</CardDescription>

          <Button size="lg" variant="link" className="w-fit px-0 text-base font-normal">
            Edit Profile
          </Button>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-muted-foreground font-normal uppercase">Billing Address</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-2.5">
          <div className="font-medium">Dainne Russell</div>
          <div className="text-muted-foreground w-full max-w-xs">4140 Parker Rd. Allentown, New Mexico 31134</div>
          <div>dainne.ressell@gmail.com</div>
          <div>(671) 555-0110</div>
        </CardContent>

        <CardFooter>
          <Button size="lg" variant="link" className="w-fit px-0 text-base font-normal">
            Edit Address
          </Button>
        </CardFooter>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader className="items-center px-2">
          <CardTitle className="row-span-2">Recent Order History</CardTitle>
          <CardAction>
            <Button size="lg" variant="link" className="w-fit px-0 text-base font-normal">
              View All
            </Button>
          </CardAction>
        </CardHeader>

        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead className="text-muted-foreground uppercase">Order Id</TableHead>
              <TableHead className="text-muted-foreground uppercase">Date</TableHead>
              <TableHead className="text-muted-foreground uppercase">Total</TableHead>
              <TableHead className="text-muted-foreground uppercase">Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentOrders.map((recentOrder) => (
              <TableRow key={recentOrder.id}>
                <TableCell>#{recentOrder.id}</TableCell>
                <TableCell>{recentOrder.date}</TableCell>
                <TableCell>
                  {recentOrder.total} THB{" "}
                  <span className="text-muted-foreground">({recentOrder.quantity} Products)</span>
                </TableCell>
                <TableCell className="capitalize">{recentOrder.status}</TableCell>
                <TableCell>
                  <Button size="lg" variant="link" className="w-fit px-0 text-base font-normal">
                    View Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
