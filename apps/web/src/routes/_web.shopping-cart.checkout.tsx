import { Container, ContainerWrapper } from "@/components/container"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/hooks/use-cart-store"

import { zodResolver } from "@hookform/resolvers/zod"
import { createFileRoute } from "@tanstack/react-router"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

const formSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  companyName: z.string().optional(),
  streetAddress: z.string(),
  region: z.string(),
  states: z.string(),
  zipcode: z.string(),
  email: z.email(),
  phone: z.string(),
  orderNotes: z.string().optional(),
  paymentMethod: z.string(),
})

const items = [
  {
    id: "crash-on-delivery",
    label: "Cash on Delivery",
  },
  {
    id: "paypal",
    label: "Paypal",
  },
  {
    id: "prompt-pay",
    label: "Prompt Pay",
  },
] as const

export const Route = createFileRoute("/_web/shopping-cart/checkout")({
  beforeLoad: () => ({ getTitle: () => "Checkout" }),
  component: RouteComponent,
  head: () => ({ meta: [{ title: "Checkout | Ecobazar eCommerce" }] }),
})

function RouteComponent() {
  const { carts } = useCart()
  const subTotal = carts.reduce((acc, curr) => (acc += curr.price * curr.quantity), 0)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      companyName: "",
      streetAddress: "",
      region: "",
      states: "",
      zipcode: "",
      email: "",
      phone: "",
      orderNotes: "",
      paymentMethod: "crash-on-delivery",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    // console.log(values)
    toast.success(<pre>{JSON.stringify(values, null, 2)}</pre>)
  }

  return (
    <Form {...form}>
      <ContainerWrapper className="py-6">
        <Container className="grid grid-cols-3 gap-5">
          <div className="col-span-2 flex flex-col gap-2.5">
            <div className="text-xl font-medium leading-tight">Billing Information</div>

            <form className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your first name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your last name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Company Name <span className="text-muted-foreground font-normal">(optional)</span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Company name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="streetAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Street Address</FormLabel>
                    <FormControl>
                      <Input placeholder="Your street address" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
                <FormField
                  control={form.control}
                  name="region"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country / Region</FormLabel>
                      <FormControl>
                        <Input placeholder="Your country / region" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="states"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>States</FormLabel>
                      <FormControl>
                        <Input placeholder="Your state" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="zipcode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Zip Code</FormLabel>
                      <FormControl>
                        <Input placeholder="Zip Code" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country / Region</FormLabel>
                      <FormControl>
                        <Input placeholder="Email Address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input placeholder="Phone number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex items-center gap-1.5">
                <Checkbox id="ship-different-address" />
                <Label htmlFor="ship-different-address">Ship to a different address</Label>
              </div>

              <div className="[.border-t]:pt-6 flex flex-1 flex-col gap-4 border-t">
                <div>Additional Info</div>

                <FormField
                  control={form.control}
                  name="orderNotes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Order Notes (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Notes about your order, e.g. special notes for delivery" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </form>
          </div>

          <Card className="col-span-1 h-fit">
            <CardHeader>
              <CardTitle>Order Summery</CardTitle>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col gap-2.5">
              <ScrollArea className="h-64">
                {carts.map((cart) => {
                  return (
                    <div className="flex items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <picture>
                          <img src={cart.img.url} alt={cart.img.alt} width={60} height={60} />
                        </picture>

                        <div className="text-sm">
                          {cart.title} x {cart.quantity}
                        </div>
                      </div>

                      <div className="text-sm">{cart.price} THB</div>
                    </div>
                  )
                })}
              </ScrollArea>

              <div className="[.border-t]:pt-2.5 flex items-center justify-between border-b border-t pb-2.5">
                <div>Subtotal:</div>

                <div>{subTotal} THB</div>
              </div>

              <div className="flex items-center justify-between border-b pb-2.5">
                <div>Shipping:</div>

                <div className="font-medium">Free</div>
              </div>

              <div className="flex items-center justify-between">
                <div>Total:</div>

                <div className="text-xl font-medium">{subTotal} THB</div>
              </div>

              <FormField
                control={form.control}
                name="paymentMethod"
                render={() => (
                  <FormItem>
                    <FormLabel className="my-4 text-lg font-medium">Payment Method</FormLabel>
                    {items.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="paymentMethod"
                        render={({ field }) => {
                          return (
                            <FormItem key={item.id} className="flex flex-row items-center gap-2">
                              <FormControl>
                                <Checkbox defaultValue={field.value} {...field} />
                              </FormControl>
                              <FormLabel className="text-sm font-normal">{item.label}</FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>

            <CardFooter>
              <Button className="w-full rounded-full" onClick={form.handleSubmit(onSubmit)}>
                Place Order
              </Button>
            </CardFooter>
          </Card>
        </Container>
      </ContainerWrapper>
    </Form>
  )
}
