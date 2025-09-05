import { cn } from "@/lib/utils"

import { Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import * as React from "react"

import { ProductBestSellerCard } from "./best-seller-card"
import { ProductCard } from "./product-card"
import { buttonVariants } from "../../../components/ui/button"

const bestSellerProducts = [
  {
    id: 1,
    title: "Green Apple",
    description: "",
    price: 14.99,
    isDiscount: true,
    discountPrice: 20.99,
    img: { url: "/green-apple-picture.png", alt: "Green Apple Picture" },
  },
  {
    id: 2,
    title: "Chaines Cabbage",
    description: "",
    price: 14.99,
    isDiscount: false,
    discountPrice: 0,
    img: { url: "/chaines-cabbage-picture.png", alt: "Chaines Cabbage Picture" },
  },
  {
    id: 3,
    title: "Green Lettuce",
    description: "",
    price: 14.99,
    isDiscount: false,
    discountPrice: 0,
    img: { url: "/green-capsicum-picture.png", alt: "Green Lettuce Picture" },
  },
  {
    id: 4,
    title: "Green Chili",
    description: "",
    price: 14.99,
    isDiscount: false,
    discountPrice: 0,
    img: { url: "/green-capsicum-picture.png", alt: "Green Chili Picture" },
  },
  {
    id: 5,
    title: "Corn",
    description: "",
    price: 14.99,
    isDiscount: false,
    discountPrice: 0,
    img: { url: "/ladies-finger-picture.png", alt: "Corn Picture" },
  },
]

const hotDealProducts = [
  {
    id: 1,
    title: "Green Apple",
    price: 14.99,
    img: {
      url: "/green-apple-thumnails.png",
      alt: "Green Apple Picture",
    },
  },
  {
    id: 2,
    title: "Indian Malta",
    price: 14.99,
    img: {
      url: "/indian-malta-thumnails.png",
      alt: "Indian Malta Picture",
    },
  },
  {
    id: 3,
    title: "Green Lettuce",
    price: 14.99,
    img: {
      url: "/green-lettuce-thumnails.png",
      alt: "Green Lettuce Picture",
    },
  },
]

const bestSellerProductsThumbnails = [
  {
    id: 1,
    title: "Eggplant",
    price: 14.99,
    img: {
      url: "/eggplant-thumnails.png",
      alt: "Eggplant Picture",
    },
  },
  {
    id: 2,
    title: "Red Capsicum",
    price: 14.99,
    img: {
      url: "/red-capsicum-thumnails.png",
      alt: "Red Capsicum Picture",
    },
  },
  {
    id: 3,
    title: "Red Tomatoes",
    price: 14.99,
    img: {
      url: "/red-tomatoes-thumnails.png",
      alt: "Red Tomatoes Picture",
    },
  },
]

const topRateProducts = [
  {
    id: 1,
    title: "Big Potatoes",
    price: 14.99,
    img: {
      url: "/big-potatoes-thumnails.png",
      alt: "Big Potatoes Picture",
    },
  },
  {
    id: 1,
    title: "Corn",
    price: 14.99,
    img: {
      url: "/corn-thumnails.png",
      alt: "Corn Picture",
    },
  },
  {
    id: 3,
    title: "Fresh cauliflower",
    price: 14.99,
    img: {
      url: "/fresh-cauliflower-thumnails.png",
      alt: "Fresh cauliflower Picture",
    },
  },
]

function BestSellerSection({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("relative", className)} {...props}>
      <div className="container-wrapper">
        <div className="container overflow-hidden">
          <section className="theme-container flex flex-1 flex-col gap-10 [--card-height:calc(var(--spacing)*108)] [--card-width:calc(var(--spacing)*78)]">
            <div className="flex justify-between">
              <h2 className="text-4xl">Best Seller Products</h2>

              <Link to="/" className={cn(buttonVariants({ variant: "link" }), "has-[>svg]:px-8")}>
                <span>View All</span>
                <ArrowRightIcon />
              </Link>
            </div>

            <div className="grid grid-cols-5 gap-5">
              {bestSellerProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={{
                    title: item.title,
                    description: item.description,
                    price: item.price,
                    isDiscount: item.isDiscount,
                    discountPrice: item.discountPrice,
                    img: { url: item.img.url, alt: item.img.alt },
                  }}
                />
              ))}
            </div>

            <div className="grid grid-cols-4 gap-5">
              <div className="flex flex-col gap-4">
                <div className="text-2xl font-medium">Hot Deals</div>

                <div className="flex flex-col gap-2.5">
                  {hotDealProducts.map((item) => (
                    <ProductBestSellerCard
                      key={item.id}
                      product={{
                        title: item.title,
                        price: item.price,
                        img: { url: item.img.url, alt: item.img.alt },
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="text-2xl font-medium">Best Seller</div>

                <div className="flex flex-col gap-2.5">
                  {bestSellerProductsThumbnails.map((item) => (
                    <ProductBestSellerCard
                      key={item.id}
                      product={{
                        title: item.title,
                        price: item.price,
                        img: { url: item.img.url, alt: item.img.alt },
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="text-2xl font-medium">Top Rated</div>

                <div className="flex flex-col gap-2.5">
                  {topRateProducts.map((item) => (
                    <ProductBestSellerCard
                      key={item.id}
                      product={{
                        title: item.title,
                        price: item.price,
                        img: { url: item.img.url, alt: item.img.alt },
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="max-h-(--card-height) max-w-(--card-width) bg-[url(/best-seller-banner.png)] bg-contain bg-center bg-no-repeat text-center">
                <div className="flex h-full flex-col items-center gap-5 pt-8">
                  <div className="flex flex-col items-center gap-px">
                    <div className="text-sm uppercase">Hot Sale</div>
                    <div className="text-3xl">
                      <span className="block font-semibold">Save 37%</span> on Every Order
                    </div>
                  </div>

                  <Link
                    to="/"
                    className={cn(
                      buttonVariants({ variant: "secondary" }),
                      "text-primary h-12 rounded-full has-[>svg]:px-8"
                    )}
                  >
                    <span>Shop Now</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export { BestSellerSection }
