import { cn } from "@/lib/utils"

import { EyeIcon, HeartIcon, ShoppingBasket, StarIcon } from "lucide-react"

import { Button } from "../../../components/ui/button"

function ProductBestSellerCard({
  product,
}: {
  product: {
    img: { url: string; alt: string }
    title: string
    price: number
  }
}) {
  return (
    <div
      className={cn(
        "relative isolate",
        "bg-card shadow-xs flex h-full min-h-[calc(var(--spacing)*30)] gap-4 rounded-xl border p-2",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible::ring-[3px]",
        "bg-card outline-non rounded-xl border py-px transition-all",
        "group/card hover:border-primary hover:shadow-sm"
      )}
    >
      <picture className="h-full w-auto">
        <img src={product.img.url} alt={product.img.alt} width={102} height={102} />
      </picture>

      <div className="flex w-full flex-1 flex-col justify-center gap-1.5">
        <div className="flex flex-col gap-x-0">
          <div className="group-hover/card:text-primary">{product.title}</div>
          <div className="group-hover/card:hidden">${product.price}</div>
        </div>

        <div className="flex gap-px group-hover/card:hidden [&_svg]:size-4 [&_svg]:shrink-0">
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon key={index} className="fill-current stroke-1 text-amber-400" />
          ))}
        </div>

        <div className="hidden w-full gap-2 group-hover/card:flex">
          <Button size="icon" variant="outline" className="rounded-full">
            <ShoppingBasket />
          </Button>

          <Button size="icon" variant="outline" className="rounded-full">
            <EyeIcon />
          </Button>

          <Button size="icon" variant="outline" className="rounded-full">
            <HeartIcon />
          </Button>
        </div>
      </div>
    </div>
  )
}

export { ProductBestSellerCard }
