import { buttonVariants } from "@/components/ui/button"

import { cn } from "@/lib/utils"
import { Link } from "@tanstack/react-router"

import { ProductCard } from "./product-card"

const featureProducts = [
  {
    id: "VGB-00008",
    title: "Green Apple",
    description: "",
    price: 14.99,
    isDiscount: true,
    discountPrice: 20.99,
    img: { url: "/green-apple-picture.png", alt: "Green Apple Picture" },
  },
  {
    id: "VGB-00003",
    title: "Chaines Cabbage",
    description: "",
    price: 14.99,
    isDiscount: false,
    discountPrice: 0,
    img: { url: "/chaines-cabbage-picture.png", alt: "Chaines Cabbage Picture" },
  },
  {
    id: "VGB-00010",
    title: "Green Capsicum",
    description: "",
    price: 14.99,
    isDiscount: false,
    discountPrice: 0,
    img: { url: "/green-capsicum-picture.png", alt: "Green Capsicum Picture" },
  },
  {
    id: "VGB-00015",
    title: "Ladies Finger",
    description: "",
    price: 14.99,
    isDiscount: false,
    discountPrice: 0,
    img: { url: "/ladies-finger-picture.png", alt: "Ladies Finger Picture" },
  },
]

function ProductFeatureSection({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("relative", className)} {...props}>
      <div className="container-wrapper">
        <div className="container overflow-hidden">
          <section className="theme-container flex flex-1 flex-col gap-10">
            <div className="flex justify-between">
              <h2 className="text-4xl">Featured Products</h2>

              <Link to="/" className={cn(buttonVariants({ variant: "link" }))}>
                View All
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-5">
              {featureProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={{
                    id: item.id,
                    title: item.title,
                    description: item.description,
                    price: item.price,
                    isOutOfStock: false,
                    isDiscount: item.isDiscount,
                    discountPrice: item.discountPrice,
                    img: { url: item.img.url, alt: item.img.alt },
                  }}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export { ProductFeatureSection }
