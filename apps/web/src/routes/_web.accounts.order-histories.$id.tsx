import { buttonVariants } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { createFileRoute, Link } from "@tanstack/react-router"
import { recentOrders } from "./_web.accounts.order-histories.route"

export const Route = createFileRoute("/_web/accounts/order-histories/$id")({
  beforeLoad: () => ({ getTitle: () => "Order Detail" }),
  loader: ({ params: { id } }) => ({ order: recentOrders.find((order) => order.id === id) }),
  component: RouteComponent,
})

function RouteComponent() {
  const { order } = Route.useLoaderData()

  if (!order) return null

  return (
    <Card className="gap-4 rounded-lg py-2 shadow-none md:col-span-3">
      <CardHeader className="[.border-b]:pb-2 items-center border-b px-4">
        <div className="row-span-2 flex items-center gap-2.5">
          <CardTitle>Order Details</CardTitle>

          <div className="bg-secondary-foreground size-1 rounded-full"></div>

          <CardDescription className="flex items-center gap-2.5">
            <div>April 24, 2021</div>
            <div className="bg-secondary-foreground size-1 rounded-full"></div>
            <div>3 Products</div>
          </CardDescription>
        </div>

        <CardAction>
          <Link
            to="/accounts/order-histories"
            className={cn(buttonVariants({ size: "lg", variant: "link" }), "w-fit px-0")}
          >
            Back to List
          </Link>
        </CardAction>
      </CardHeader>

      <CardContent className="flex items-center gap-2.5 px-4">
        <div className="flex flex-1 items-center md:basis-1/2">
          <Card className="w-full rounded-lg rounded-r-none border-r-0 py-2 shadow-none">
            <CardHeader className="[.border-b]:pb-2 border-b px-2">
              <CardTitle>Billing Address</CardTitle>
            </CardHeader>

            <CardContent className="flex flex-col gap-2 px-2">
              <div className="font-medium">Dainne Russell</div>

              <div className="text-muted-foreground w-full max-w-xs">4140 Parker Rd. Allentown, New Mexico 31134</div>
            </CardContent>

            <CardFooter className="flex-col items-start gap-2.5 px-2">
              <div className="flex flex-col gap-1">
                <Label className="text-muted-foreground uppercase">Email</Label>
                <div>dainne.ressell@gmail.com</div>
              </div>

              <div className="flex flex-col gap-1">
                <Label className="text-muted-foreground uppercase">Phone</Label>
                <div>(671) 555-0110</div>
              </div>
            </CardFooter>
          </Card>
          <Card className="w-full rounded-lg rounded-l-none py-2 shadow-none">
            <CardHeader className="[.border-b]:pb-2 border-b px-2">
              <CardTitle>Shipping Address</CardTitle>
            </CardHeader>

            <CardContent className="flex flex-col gap-2 px-2">
              <div className="font-medium">Dainne Russell</div>

              <div className="text-muted-foreground w-full max-w-xs">4140 Parker Rd. Allentown, New Mexico 31134</div>
            </CardContent>

            <CardFooter className="flex-col items-start gap-2.5 px-2">
              <div className="flex flex-col gap-1">
                <Label className="text-muted-foreground uppercase">Email</Label>
                <div>dainne.ressell@gmail.com</div>
              </div>

              <div className="flex flex-col gap-1">
                <Label className="text-muted-foreground uppercase">Phone</Label>
                <div>(671) 555-0110</div>
              </div>
            </CardFooter>
          </Card>
        </div>

        <Card className="h-full gap-2 rounded-lg py-2 shadow-none md:basis-1/3">
          <CardHeader className="[.border-b]:pb-2 flex items-center justify-between gap-2 border-b px-2">
            <div className="flex flex-col gap-1">
              <Label className="text-muted-foreground">Order ID:</Label>
              <div>#ORD-00001</div>
            </div>

            <Separator orientation="vertical" />

            <div className="flex flex-col gap-1">
              <Label className="text-muted-foreground">Payment Method:</Label>
              <div>Promptpay</div>
            </div>
          </CardHeader>

          <CardContent className="my-auto flex flex-1 flex-col justify-center gap-2 px-2">
            <div className="flex items-center justify-between border-b pb-2 pt-2 first:pt-0 last:border-b-0 last:pb-0">
              <div>Subtotal:</div>

              <div>365 THB</div>
            </div>

            <div className="flex items-center justify-between border-b pb-2 pt-2 first:pt-0 last:border-b-0 last:pb-0">
              <div>Discount:</div>

              <div>20%</div>
            </div>

            <div className="flex items-center justify-between border-b pb-2 pt-2 first:pt-0 last:border-b-0 last:pb-0">
              <div>Shipping:</div>

              <div>Free</div>
            </div>
          </CardContent>

          <CardFooter className="[.border-t]:pt-4 mt-auto items-center justify-between border-t px-2">
            <div>Total</div>

            <div>84 THB</div>
          </CardFooter>
        </Card>
      </CardContent>

      <CardFooter className="px-0">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead className="text-muted-foreground uppercase">Product</TableHead>
              <TableHead className="text-muted-foreground uppercase">Price</TableHead>
              <TableHead className="text-muted-foreground uppercase">Quantity</TableHead>
              <TableHead className="text-muted-foreground uppercase">Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {order.products?.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="flex items-center gap-1">
                  <picture>
                    <img src={product.img.url} alt={product.img.alt} width={70} height={70} />
                  </picture>

                  <div>{product.title}</div>
                </TableCell>
                <TableCell>{product.price} THB</TableCell>
                <TableCell>{product.quantity}</TableCell>
                <TableCell>{product.price * product.quantity} THB</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardFooter>
    </Card>
  )
}
