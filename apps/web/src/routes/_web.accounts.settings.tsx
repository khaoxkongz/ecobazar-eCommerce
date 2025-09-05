import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { createFileRoute } from "@tanstack/react-router"
import { useForm } from "react-hook-form"
import { z } from "zod"

export const Route = createFileRoute("/_web/accounts/settings")({
  beforeLoad: () => ({ getTitle: () => "Dashboard" }),
  component: RouteComponent,
})

const accountSchema = z.object({
  firstName: z.string().min(1, "First Name is Required."),
  lastName: z.string().min(1, "Last Name is Required."),
  email: z.email().min(1, "Email is Required."),
  phone: z.string().min(1, "Phone is Required."),
})

const billingAddressSchema = z.object({
  firstName: z.string().min(1, "First Name is Required."),
  lastName: z.string().min(1, "Last Name is Required."),
  companyName: z.string().optional(),
  streetAddress: z.string().min(1, "Street Address is Required."),
  region: z.string().min(1, "Region is Required."),
  states: z.string().min(1, "States is Required."),
  zipcode: z.string().min(1, "Zip Code is Required."),
  email: z.email().min(1, "Email is Required."),
  phone: z.string().min(1, "Phone is Required."),
})

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current Password is Required."),
    newPassoword: z.string().min(1, "New Password is Required."),
    confirmPassword: z.string().min(1, "Confirm Password is Required."),
  })
  .refine(({ newPassoword, confirmPassword }) => newPassoword === confirmPassword)

function RouteComponent() {
  const accountForm = useForm<z.infer<typeof accountSchema>>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    },
  })

  const billingAddressForm = useForm<z.infer<typeof billingAddressSchema>>({
    resolver: zodResolver(billingAddressSchema),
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
    },
  })

  const changePasswordForm = useForm<z.infer<typeof changePasswordSchema>>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassoword: "",
      confirmPassword: "",
    },
  })

  function onAccountFormSubmit() {}

  return (
    <div className="flex flex-col gap-5 md:col-span-3">
      <Card>
        <CardHeader className="border-b">
          <CardTitle>Account Settings</CardTitle>
        </CardHeader>

        <Form {...accountForm}>
          <form onSubmit={accountForm.handleSubmit(onAccountFormSubmit)} className="flex flex-col gap-6">
            <CardContent className="flex items-center gap-2.5">
              <div className="flex flex-col gap-6 md:basis-2/3">
                <FormField
                  control={accountForm.control}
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
                  control={accountForm.control}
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
                  control={accountForm.control}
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
                  control={accountForm.control}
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

              <div className="flex flex-col items-center gap-5 md:basis-1/3">
                <Avatar className="size-56">
                  <AvatarImage />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <Button type="button" size="lg" variant="outline" className="w-fit rounded-full">
                  Chose Image
                </Button>
              </div>
            </CardContent>

            <CardFooter className="border-t">
              <Button type="submit" size="lg" className="w-fit rounded-full">
                Save Changes
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card>
        <CardHeader className="border-b">
          <CardTitle>Billing Address</CardTitle>
        </CardHeader>

        <Form {...billingAddressForm}>
          <form onSubmit={billingAddressForm.handleSubmit(onAccountFormSubmit)} className="flex flex-col gap-6">
            <CardContent className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
                <FormField
                  control={billingAddressForm.control}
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
                  control={billingAddressForm.control}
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
                  control={billingAddressForm.control}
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
                control={billingAddressForm.control}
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
                  control={billingAddressForm.control}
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
                  control={billingAddressForm.control}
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
                  control={billingAddressForm.control}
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
                  control={billingAddressForm.control}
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
                  control={billingAddressForm.control}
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
            </CardContent>

            <CardFooter className="border-t">
              <Button type="submit" size="lg" className="w-fit rounded-full">
                Save Changes
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card>
        <CardHeader className="border-b">
          <CardTitle>Change Password</CardTitle>
        </CardHeader>

        <Form {...billingAddressForm}>
          <form onSubmit={billingAddressForm.handleSubmit(onAccountFormSubmit)} className="flex flex-col gap-6">
            <CardContent className="flex flex-col gap-6">
              <FormField
                control={changePasswordForm.control}
                name="currentPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Password</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your current password..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                <FormField
                  control={changePasswordForm.control}
                  name="newPassoword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>New Password</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your new password..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={changePasswordForm.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <Input placeholder="Please type your new password again to confirm..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>

            <CardFooter className="border-t">
              <Button type="submit" size="lg" className="w-fit rounded-full">
                Change Password
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  )
}
