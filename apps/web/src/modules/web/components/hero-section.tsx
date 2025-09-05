import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

function HeroSection({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("bg-primary-foreground relative", className)} {...props}>
      <div className="container-wrapper">
        <div className="container overflow-hidden">
          <section className="flex items-center gap-5">
            <picture className="w-1/2">
              <img src="/mix-fruits-picture.png" alt="Hero section background" width={742} height={498} />
            </picture>

            <div className="flex w-1/2 flex-col gap-4">
              <div>
                <p className="text-primary font-medium uppercase">Welcome to shoppers</p>
                <h1 className="max-w-[15ch] text-7xl font-semibold">Fresh & Healthy Organic Food</h1>
              </div>

              <div className="flex flex-col gap-2.5">
                <p className="text-3xl">
                  Sale up to <span className="text-orange-400">30% OFF</span>
                </p>
                <p className="text-muted-foreground">Free shipping on all your order. we deliver, you enjoy</p>
              </div>

              <Link to="/" className={cn(buttonVariants(), "w-fit rounded-full")}>
                <span>Shop now</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </section>
        </div>
      </div>

      <img
        src="/outline-of-pea-pods.png"
        alt="Outline of Pea Pods"
        width={194}
        height={106}
        className="pointer-events-none absolute bottom-4 left-4 opacity-50"
      />

      <img
        src="/outline-chili-peppers.png"
        alt="Outline Chili Peppers"
        width={172}
        height={70}
        className="pointer-events-none absolute left-4 top-4 opacity-50"
      />

      <img
        src="/outline-mushroom.png"
        alt="Outline Mushroom"
        width={108}
        height={103}
        className="pointer-events-none absolute right-1/3 top-0 opacity-50"
      />

      <img
        src="/outline-onion.png"
        alt="Outline Onion"
        width={140}
        height={104}
        className="right-1/12 pointer-events-none absolute top-10 opacity-50"
      />

      <img
        src="/outline-carrot.png"
        alt="Outline Carrot"
        width={198}
        height={228}
        className="pointer-events-none absolute bottom-0 right-0 opacity-50"
      />
    </div>
  )
}

export { HeroSection }
