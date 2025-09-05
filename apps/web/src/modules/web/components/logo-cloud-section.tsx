import { InfiniteSlider } from "@/components/ui/infinite-slider"
import { ProgressiveBlur } from "@/components/ui/progressive-blur"
import { cn } from "@/lib/utils"
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Input } from "../../../components/ui/input"

function LogoCloudSection({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("relative", className)} {...props}>
      <div className="container-wrapper">
        <div className="container overflow-hidden">
          <section className="theme-container flex flex-col gap-10">
            <div className="group relative">
              <div className="flex flex-col items-center md:flex-row">
                <div className="md:max-w-xs md:border-r md:pr-6">
                  <p className="text-end text-sm">Powering the best teams</p>
                </div>

                <div className="relative py-6 md:w-[calc(100%-11rem)]">
                  <InfiniteSlider speedOnHover={20} speed={40} gap={112}>
                    <div className="flex">
                      <img
                        className="mx-auto h-5 w-fit dark:invert"
                        src="https://html.tailus.io/blocks/customers/nvidia.svg"
                        alt="Nvidia Logo"
                        height="20"
                        width="auto"
                      />
                    </div>

                    <picture className="flex">
                      <img
                        className="mx-auto h-4 w-fit dark:invert"
                        src="https://html.tailus.io/blocks/customers/column.svg"
                        alt="Column Logo"
                        height="16"
                        width="auto"
                      />
                    </picture>
                    <picture className="flex">
                      <img
                        className="mx-auto h-4 w-fit dark:invert"
                        src="https://html.tailus.io/blocks/customers/github.svg"
                        alt="GitHub Logo"
                        height="16"
                        width="auto"
                      />
                    </picture>
                    <picture className="flex">
                      <img
                        className="mx-auto h-5 w-fit dark:invert"
                        src="https://html.tailus.io/blocks/customers/nike.svg"
                        alt="Nike Logo"
                        height="20"
                        width="auto"
                      />
                    </picture>
                    <picture className="flex">
                      <img
                        className="mx-auto h-5 w-fit dark:invert"
                        src="https://html.tailus.io/blocks/customers/lemonsqueezy.svg"
                        alt="Lemon Squeezy Logo"
                        height="20"
                        width="auto"
                      />
                    </picture>
                    <picture className="flex">
                      <img
                        className="mx-auto h-4 w-fit dark:invert"
                        src="https://html.tailus.io/blocks/customers/laravel.svg"
                        alt="Laravel Logo"
                        height="16"
                        width="auto"
                      />
                    </picture>
                    <picture className="flex">
                      <img
                        className="mx-auto h-7 w-fit dark:invert"
                        src="https://html.tailus.io/blocks/customers/lilly.svg"
                        alt="Lilly Logo"
                        height="28"
                        width="auto"
                      />
                    </picture>

                    <div className="flex">
                      <img
                        className="mx-auto h-6 w-fit dark:invert"
                        src="https://html.tailus.io/blocks/customers/openai.svg"
                        alt="OpenAI Logo"
                        height="24"
                        width="auto"
                      />
                    </div>
                  </InfiniteSlider>

                  <div className="bg-linear-to-r from-background absolute inset-y-0 left-0 w-20"></div>
                  <div className="bg-linear-to-l from-background absolute inset-y-0 right-0 w-20"></div>
                  <ProgressiveBlur
                    className="pointer-events-none absolute left-0 top-0 h-full w-20"
                    direction="left"
                    blurIntensity={1}
                  />
                  <ProgressiveBlur
                    className="pointer-events-none absolute right-0 top-0 h-full w-20"
                    direction="right"
                    blurIntensity={1}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-5">
              <Card className="border-primary/30">
                <CardHeader className="gap-3">
                  <Button
                    size="icon"
                    className="bg-primary/10 text-primary size-12 rounded-full [&_svg:not([class*='size-'])]:size-6"
                  >
                    <MapPinIcon />
                  </Button>

                  <CardTitle>Our Location</CardTitle>
                  <CardDescription className="max-w-xs text-pretty">
                    1901 Thornridge Cir. Shiloh, Washington DC 20020, United States
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-primary/30">
                <CardHeader className="gap-3">
                  <Button
                    size="icon"
                    className="bg-primary/10 text-primary size-12 rounded-full [&_svg:not([class*='size-'])]:size-6"
                  >
                    <PhoneIcon />
                  </Button>

                  <CardTitle>Call Us 24/7</CardTitle>
                  <CardDescription className="text-primary text-2xl font-medium">(303) 555-0105</CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-primary/30 col-span-2">
                <CardHeader className="gap-3">
                  <Button
                    size="icon"
                    className="bg-primary/10 text-primary size-12 rounded-full [&_svg:not([class*='size-'])]:size-6"
                  >
                    <MailIcon />
                  </Button>

                  <CardTitle>Subscribe Newsletter</CardTitle>

                  <div className="relative">
                    <Input placeholder="Your email address" className="rounded-full pl-2.5" />

                    <Button className="absolute inset-y-0 end-0 rounded-full">Subscribe</Button>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export { LogoCloudSection }
