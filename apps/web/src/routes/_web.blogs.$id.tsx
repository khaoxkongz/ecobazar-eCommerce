import { Container, ContainerWrapper } from "@/components/container"
import { Icons } from "@/components/icons"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { zodResolver } from "@hookform/resolvers/zod"

import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRightIcon, Calendar1Icon, MessageSquareIcon, SearchIcon, TagIcon, UserRoundIcon } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import z from "zod"

const formSchema = z.object({
  fullName: z.string().min(1, {
    error: "Name is required.",
  }),
  email: z.email({ error: "Email is required." }),
  message: z.string().min(1, {
    error: "Message is required.",
  }),
  checkbox: z.string().optional(),
})

export const Route = createFileRoute("/_web/blogs/$id")({
  beforeLoad: () => ({ getTitle: () => "Blog Detail" }),
  component: RouteComponent,
  head: () => ({ meta: [{ title: "Blog Detail | Ecobazar eCommerce" }] }),
})

function RouteComponent() {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      message: "",
      checkbox: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast.success(<pre>{JSON.stringify(values, null, 2)}</pre>)
  }

  return (
    <ContainerWrapper className="py-10">
      <Container className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="flex flex-col gap-8 md:col-span-2">
          <div className="flex flex-col gap-4">
            <picture>
              <img src="/fresh-oranges.png" alt="Fresh Oranges" width={872} height={600} />
            </picture>

            <div className="flex gap-4">
              <Badge variant="outline">
                <TagIcon />
                Food
              </Badge>
              <Badge variant="outline">
                <UserRoundIcon />
                By Admin
              </Badge>
              <Badge variant="outline">
                <MessageSquareIcon />
                65 Comments
              </Badge>
            </div>

            <div className="flex flex-col gap-4 border-b pb-4">
              <div className="text-4xl font-medium">
                Maecenas tempor urna sed quam mollis, a placerat dui fringill Suspendisse.
              </div>

              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  <picture className="relative size-12 overflow-hidden rounded-full">
                    <img src="" alt="" width={48} height={48} className="size-12 rounded-full" />
                  </picture>

                  <div className="flex flex-col gap-px">
                    <div>Cameron Williamson</div>
                    <div className="text-muted-foreground flex items-center gap-1 text-xs">
                      <div>4 April, 2021</div>
                      <div className="bg-muted-foreground size-1 rounded-full"></div>
                      <div>6 min read</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <Link
                    to="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="text-muted-foreground hover:text-primary inline-flex shrink-0 [&_svg]:size-7 [&_svg]:shrink-0"
                  >
                    <Icons.Facebook className="text-primary fill-current stroke-1" />
                  </Link>

                  <Link
                    to="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-muted-foreground hover:text-primary inline-flex shrink-0 [&_svg]:size-6 [&_svg]:shrink-0"
                  >
                    <Icons.Instagram className="stroke-1" />
                  </Link>

                  <Link
                    to="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Tiktok"
                    className="text-muted-foreground hover:text-primary inline-flex shrink-0 [&_svg]:size-6 [&_svg]:shrink-0"
                  >
                    <Icons.TikTok className="stroke-1" />
                  </Link>

                  <Link
                    to="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                    className="text-muted-foreground hover:text-primary inline-flex shrink-0 [&_svg]:size-6 [&_svg]:shrink-0"
                  >
                    <Icons.Twitter className="stroke-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="text-xl font-medium">
              Maecenas lacinia felis nec placerat sollicitudin. Quisque placerat dolor at scelerisque imperdiet.
              Phasellus tristique felis dolor.
            </div>

            <div className="text-muted-foreground">
              Maecenas elementum in risus sed condimentum. Duis convallis ante ac tempus maximus. Fusce malesuada sed
              velit ut dictum. Morbi faucibus vitae orci at euismod. Integer auctor augue in erat vehicula, quis
              fermentum ex finibus.
            </div>

            <div className="text-muted-foreground">
              Mauris pretium elit a dui pulvinar, in ornare sapien euismod. Nullam interdum nisl ante, id feugiat quam
              euismod commodo. Sed ultrices lectus ut iaculis rhoncus. Aenean non dignissim justo, at fermentum turpis.
              Sed molestie, ligula ut molestie ultrices, tellus ligula viverra neque, malesuada consectetur diam sapien
              volutpat risus. Quisque eget tortor lobortis, facilisis metus eu, elementum est. Nunc sit amet erat quis
              ex convallis suscipit. ur ridiculus mus.
            </div>

            <div className="flex items-center gap-1.5">
              <picture>
                <img src="/a-pile-of-oranges.png" alt="A Pile of Oranges" width={424} height={356} />
              </picture>

              <picture>
                <img src="/fresh-mango-and-juice.png" alt="Fresh Mango and Juice" width={424} height={356} />
              </picture>
            </div>

            <div className="text-muted-foreground">
              Sed dictum non nulla eu imperdiet. Duis elit libero, vulputate quis vehicula ut, vestibulum ut mauris.
              Nullam non felis varius dui rutrum rutrum in a nisi. Suspendisse elementum rutrum lorem sed luctus. Proin
              iaculis euismod metus non sollicitudin. Duis vel luctus lacus. Nullam faucibus iaculis convallis. In
              ullamcorper nibh ipsum, eget lacinia eros pulvinar a. Integer accumsan arcu nec faucibus ultricies.
            </div>

            <div className="relative flex items-center gap-12 rounded-lg bg-[url(/fresh-harvest-on-black-background.png)] bg-contain bg-center bg-no-repeat px-14 py-16">
              <div className="flex flex-col gap-4 text-sm">
                <div className="flex flex-col gap-1.5">
                  <div className="text-muted-foreground uppercase">Summer Sales</div>
                  <div className="text-secondary text-4xl font-medium">Fresh Fruit</div>
                </div>

                <Button size="lg" className="w-fit rounded-full">
                  <span>Shop Now</span>
                  <ArrowRightIcon />
                </Button>
              </div>

              <div className="bg-primary-foreground/5 flex size-24 items-center justify-center rounded-full">
                <div className="max-w-3xs text-muted-foreground w-full text-center text-xs font-normal uppercase">
                  Up to <div className="text-2xl font-bold text-orange-400">56%</div> off
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="text-xl font-medium">Leave a Comment</div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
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
                        <FormLabel>Email</FormLabel>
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
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Enter your message..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="checkbox"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-2">
                      <FormControl>
                        <Checkbox {...field} />
                      </FormControl>
                      <FormLabel className="text-muted-foreground font-normal">
                        Save my name and email in this browser for the next time I comment.
                      </FormLabel>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-fit rounded-full">
                  Post Comments
                </Button>
              </form>
            </Form>
          </div>

          <div className="flex flex-col gap-4">
            <div className="text-xl font-medium">Comment</div>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4 border-b pb-4 last:border-b-0 last:pb-0">
                <Avatar className="size-10">
                  <AvatarImage />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <div className="text-muted-foreground flex flex-col gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="text-foreground font-medium">Annette Black</div>
                    <div className="bg-secondary-foreground size-1 rounded-full"></div>
                    <div>26 Apr, 2021</div>
                  </div>

                  <div className="text-sm font-normal">
                    In a nisi commodo, porttitor ligula consequat, tincidunt dui. Nulla volutpat, metus eu aliquam
                    malesuada, elit libero venenatis urna, consequat maximus arcu diam non diam.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b pb-4 last:border-b-0 last:pb-0">
                <Avatar className="size-10">
                  <AvatarImage />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <div className="text-muted-foreground flex flex-col gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="text-foreground font-medium">Annette Black</div>
                    <div className="bg-secondary-foreground size-1 rounded-full"></div>
                    <div>26 Apr, 2021</div>
                  </div>

                  <div className="text-sm font-normal">
                    In a nisi commodo, porttitor ligula consequat, tincidunt dui. Nulla volutpat, metus eu aliquam
                    malesuada, elit libero venenatis urna, consequat maximus arcu diam non diam.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b pb-4 last:border-b-0 last:pb-0">
                <Avatar className="size-10">
                  <AvatarImage />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <div className="text-muted-foreground flex flex-col gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="text-foreground font-medium">Annette Black</div>
                    <div className="bg-secondary-foreground size-1 rounded-full"></div>
                    <div>26 Apr, 2021</div>
                  </div>

                  <div className="text-sm font-normal">
                    In a nisi commodo, porttitor ligula consequat, tincidunt dui. Nulla volutpat, metus eu aliquam
                    malesuada, elit libero venenatis urna, consequat maximus arcu diam non diam.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b pb-4 last:border-b-0 last:pb-0">
                <Avatar className="size-10">
                  <AvatarImage />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <div className="text-muted-foreground flex flex-col gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="text-foreground font-medium">Annette Black</div>
                    <div className="bg-secondary-foreground size-1 rounded-full"></div>
                    <div>26 Apr, 2021</div>
                  </div>

                  <div className="text-sm font-normal">
                    In a nisi commodo, porttitor ligula consequat, tincidunt dui. Nulla volutpat, metus eu aliquam
                    malesuada, elit libero venenatis urna, consequat maximus arcu diam non diam.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b pb-4 last:border-b-0 last:pb-0">
                <Avatar className="size-10">
                  <AvatarImage />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <div className="text-muted-foreground flex flex-col gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="text-foreground font-medium">Annette Black</div>
                    <div className="bg-secondary-foreground size-1 rounded-full"></div>
                    <div>26 Apr, 2021</div>
                  </div>

                  <div className="text-sm font-normal">
                    In a nisi commodo, porttitor ligula consequat, tincidunt dui. Nulla volutpat, metus eu aliquam
                    malesuada, elit libero venenatis urna, consequat maximus arcu diam non diam.
                  </div>
                </div>
              </div>
            </div>

            <Button size="lg" variant="outline" className="w-fit rounded-full">
              Load more
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="relative border-b pb-4">
            <Input placeholder="Search..." className="pl-7" />
            <SearchIcon className="absolute left-2 top-2 size-4 translate-y-0.5 stroke-1" />
          </div>

          <div className="flex flex-col gap-4 border-b pb-4">
            <div className="font-medium">Top Categories</div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Fresh Fruit</div>

                <div className="text-muted-foreground">(134)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Vegetables</div>

                <div className="text-muted-foreground">(150)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Cooking</div>

                <div className="text-muted-foreground">(54)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Snacks</div>

                <div className="text-muted-foreground">(47)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Beverages</div>

                <div className="text-muted-foreground">(43)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Beauty & Health</div>

                <div className="text-muted-foreground">(38)</div>
              </div>
              <div className="flex items-center justify-between text-sm font-normal">
                <div>Bread & Bakery</div>

                <div className="text-muted-foreground">(15)</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-b pb-4">
            <div className="font-medium">Popular Tag</div>

            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Healthy
              </Badge>
              <Badge variant="default" className="rounded-full px-2 py-1">
                Low fat
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Vegetarian
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Bread
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Kid foods
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Vitamins
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Snacks
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Tiffin
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Meat
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Launch
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2 py-1">
                Dinner
              </Badge>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-b pb-4">
            <div className="font-medium">Our Gallery</div>

            <div className="grid grid-cols-4 gap-2.5">
              <picture>
                <img src="/gallery-01.png" alt="Gallery 01" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-02.png" alt="Gallery 02" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-03.png" alt="Gallery 03" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-04.png" alt="Gallery 04" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-05.png" alt="Gallery 05" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-06.png" alt="Gallery 06" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-07.png" alt="Gallery 07" width={100} height={100} />
              </picture>

              <picture>
                <img src="/gallery-08.png" alt="Gallery 08" width={100} height={100} />
              </picture>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="font-medium">Recently Added</div>

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5 text-sm font-normal">
                <picture>
                  <img src="" alt="" width={100} height={77} />
                </picture>

                <div className="flex flex-1 flex-col gap-1">
                  <div className="font-medium">Curabitur porttitor orci eget nequ accumsan.</div>

                  <div className="mt-auto flex items-center gap-1.5">
                    <Calendar1Icon className="text-primary pointer-events-auto size-4 shrink-0 stroke-1" />
                    <span className="text-muted-foreground text-xs">Apr 25, 2021</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-sm font-normal">
                <picture>
                  <img src="" alt="" width={100} height={77} />
                </picture>

                <div className="flex flex-1 flex-col gap-1">
                  <div className="font-medium">Curabitur porttitor orci eget nequ accumsan.</div>

                  <div className="mt-auto flex items-center gap-1.5">
                    <Calendar1Icon className="text-primary pointer-events-auto size-4 shrink-0 stroke-1" />
                    <span className="text-muted-foreground text-xs">Apr 25, 2021</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-sm font-normal">
                <picture>
                  <img src="" alt="" width={100} height={77} />
                </picture>

                <div className="flex flex-1 flex-col gap-1">
                  <div className="font-medium">Curabitur porttitor orci eget nequ accumsan.</div>

                  <div className="mt-auto flex items-center gap-1.5">
                    <Calendar1Icon className="text-primary pointer-events-auto size-4 shrink-0 stroke-1" />
                    <span className="text-muted-foreground text-xs">Apr 25, 2021</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </ContainerWrapper>
  )
}
