import { Container, ContainerWrapper } from "@/components/container"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { zodResolver } from "@hookform/resolvers/zod"
import { createFileRoute } from "@tanstack/react-router"
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

const formSchema = z.object({
  name: z.string(),
  email: z.email(),
  title: z.string(),
  message: z.string(),
})

export const Route = createFileRoute("/_web/contact-us")({
  beforeLoad: () => ({ getTitle: () => "About Us" }),
  component: RouteComponent,
  head: () => ({ meta: [{ title: "Contact Us | Echobazar eCommerce" }] }),
})

function RouteComponent() {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      title: "",
      message: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    // console.log(values)
    toast.success(<pre>{JSON.stringify(values, null, 2)}</pre>)
  }

  return (
    <>
      <ContainerWrapper className="py-10">
        <Container className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <Card>
              <CardContent>
                <div className="flex flex-1 flex-col items-center justify-center border-b pb-6">
                  <MapPinIcon className="text-primary size-8 stroke-1" />
                  <div className="text-center">2715 Ash Dr. San Jose, South Dakota 83475</div>
                </div>

                <div className="flex flex-1 flex-col items-center justify-center border-b pb-6 pt-6">
                  <MailIcon className="text-primary size-8 stroke-1" />

                  <div className="text-center">
                    <div>Proxy@gmail.com</div>
                    <div>Help.proxy@gmail.com</div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col items-center justify-center pt-6">
                  <PhoneIcon className="text-primary size-8 stroke-1" />

                  <div className="text-center">
                    <div>(219) 555-0114</div>
                    <div>(164) 333-0487</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Just Say Hello!</CardTitle>
                <CardDescription className="w-full max-w-md">
                  Do you fancy saying hi to me or you want to get started with your project and you need my help? Feel
                  free to contact me.
                </CardDescription>
              </CardHeader>

              <Form {...form}>
                <form className="flex flex-col gap-6" onSubmit={form.handleSubmit(onSubmit)}>
                  <CardContent className="flex flex-1 flex-col gap-4">
                    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input placeholder="Your first name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input placeholder="Email Address" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input placeholder="Enter your subject..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Textarea placeholder="Enter your message..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>

                  <CardFooter className="mt-auto">
                    <Button type="submit">Send Message</Button>
                  </CardFooter>
                </form>
              </Form>
            </Card>
          </div>
        </Container>
      </ContainerWrapper>

      <picture>
        <img src="/contact-us-map.png" alt="Contact Us Map" width={1920} height={400} />
      </picture>
    </>
  )
}
