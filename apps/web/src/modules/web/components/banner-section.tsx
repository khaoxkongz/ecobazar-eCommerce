import { cn } from "@/lib/utils"

import { Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

import { Badge } from "../../../components/ui/badge"
import { buttonVariants } from "../../../components/ui/button"

function BannerSection({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("relative", className)} {...props}>
      <div className="container-wrapper">
        <div className="container">
          <section className="my-auto flex gap-5 [--card-height:calc(var(--spacing)*90)] [--card-width:calc(var(--spacing)*162)]">
            <div className="max-h-(--card-height) max-w-(--card-width) relative h-full w-full px-10 py-20">
              <picture className="pointer-events-none absolute inset-0 -z-10">
                <img src="/banner-left-picture.png" alt="/Banner Left Picture" width={648} height={360} />
              </picture>

              <div className="text-primary-foreground flex flex-col gap-5">
                <div>
                  <div className="font-medium">100% Organic</div>
                  <div className="text-4xl font-semibold">Fruit & Vegetable</div>
                </div>

                <div className="text-sm">
                  Starting at: <Badge className="bg-orange-500 text-base font-medium">$11.99</Badge>
                </div>

                <Link to="/" className={cn(buttonVariants({ size: "lg" }), "w-fit has-[>svg]:px-8")}>
                  <span>Shop Now</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>

            <div className="max-h-(--card-height) max-w-(--card-width) relative h-full w-full px-10 py-20">
              <picture className="pointer-events-none absolute inset-0 -z-10">
                <img src="/banner-right-picture.png" alt="/Banner Right Picture" />
              </picture>

              <div className="text-primary-foreground flex flex-col gap-5">
                <div>
                  <div className="font-medium">sale off the week</div>
                  <div className="text-4xl font-semibold">Sales of the Year</div>
                </div>

                <div className="flex gap-2.5">
                  <div className="flex flex-col text-xl">
                    <div>00</div>
                    <div className="text-xs uppercase">Days</div>
                  </div>

                  <div>:</div>

                  <div className="flex flex-col text-xl">
                    <div>00</div>
                    <div className="text-xs uppercase">Days</div>
                  </div>

                  <div>:</div>

                  <div className="flex flex-col text-xl">
                    <div>00</div>
                    <div className="text-xs uppercase">Days</div>
                  </div>

                  <div>:</div>

                  <div className="flex flex-col text-xl">
                    <div>00</div>
                    <div className="text-xs uppercase">Days</div>
                  </div>
                </div>

                <Link to="/" className={cn(buttonVariants({ size: "lg" }), "w-fit has-[>svg]:px-8")}>
                  <span>Shop Now</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export { BannerSection }
