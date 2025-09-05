import { cn } from "@/lib/utils"

import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { Button, buttonVariants } from "../../../components/ui/button"

function WcuSection({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("bg-secondary relative", className)} {...props}>
      <div className="container-wrapper">
        <div className="container">
          <section className="theme-container flex gap-10">
            <div className="flex w-1/2 gap-5">
              <picture>
                <img src="/wcu-left-picture.png" alt="" width={276} height={400} />
              </picture>
              <picture>
                <img src="/wcu-right-picture.png" alt="" width={444} height={457} />
              </picture>
            </div>

            <div className="flex w-1/2 flex-col gap-6">
              <h3 className="w-full max-w-[15ch] text-4xl font-semibold">100% Trusted Organic Food Store</h3>

              <div className="flex gap-1.5">
                <Button size="icon" className="[&_svg]:size-2.5! size-4 translate-y-1 rounded-full">
                  <CheckIcon />
                </Button>

                <div className="flex flex-col gap-0.5">
                  <h6>Healthy & natural food for lovers of healthy food.</h6>
                  <p className="text-muted-foreground max-w-prose text-pretty text-sm">
                    Ut quis tempus erat. Phasellus euismod bibendum magna non tristique. Pellentesque semper vestibulum
                    elit sed condimentum. Nunc pretium fermentum interdum.
                  </p>
                </div>
              </div>

              <div className="flex gap-1.5">
                <Button size="icon" className="[&_svg]:size-2.5! size-4 translate-y-1 rounded-full">
                  <CheckIcon />
                </Button>

                <div className="flex flex-col gap-0.5">
                  <h6>Every day fresh and quality products for you.</h6>
                  <p className="text-muted-foreground max-w-prose text-pretty text-sm">
                    Maecenas vehicula a justo quis laoreet. Sed in placerat nibh, a posuere ex. Morbi sem neque, aliquam
                    sed orci et, rhoncus lobortis felis. Sed vestibulum nisl sit amet sapien.
                  </p>
                </div>
              </div>

              <Link to="/" className={cn(buttonVariants(), "w-fit rounded-full")}>
                <span>Shop now</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export { WcuSection }
