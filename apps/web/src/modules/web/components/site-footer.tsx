import { Icons } from "@/components/icons"
import { Link, type LinkOptions } from "@tanstack/react-router"
import { SproutIcon } from "lucide-react"

const links: {
  group: string
  items: {
    title: string
    linkOptions: LinkOptions
  }[]
}[] = [
  {
    group: "My Account",
    items: [
      {
        title: "My Account",
        linkOptions: {
          to: "/accounts/dashboard",
        },
      },
      {
        title: "Order History",
        linkOptions: {
          to: "/accounts/order-histories",
        },
      },
      {
        title: "Shoping Cart",
        linkOptions: {
          to: "/shopping-cart",
        },
      },
      {
        title: "Wishlist",
        linkOptions: {
          to: "/wishlist",
        },
      },
    ],
  },
  {
    group: "Helps",
    items: [
      {
        title: "Contact",
        linkOptions: {
          to: "/contact-us",
        },
      },
      {
        title: "Faqs",
        linkOptions: {
          to: "/faqs",
        },
      },
      {
        title: "Terms & Condition",
        linkOptions: {
          to: "/",
        },
      },
      {
        title: "Privacy Policy",
        linkOptions: {
          to: "/",
        },
      },
    ],
  },
  {
    group: "Proxy",
    items: [
      {
        title: "About",
        linkOptions: {
          to: "/about-us",
        },
      },
      {
        title: "Shop",
        linkOptions: {
          to: "/categories/vegetables",
        },
      },
      {
        title: "Track Order",
        linkOptions: {
          to: "/accounts/order-histories",
        },
      },
    ],
  },
  {
    group: "Legal",
    items: [
      {
        title: "License",
        linkOptions: {
          to: "/",
        },
      },
      {
        title: "Privacy",
        linkOptions: {
          to: "/",
        },
      },
      {
        title: "Cookies",
        linkOptions: {
          to: "/",
        },
      },
      {
        title: "Security",
        linkOptions: {
          to: "/",
        },
      },
    ],
  },
]

function SiteFooter() {
  return (
    <div className="bg-secondary-foreground">
      <div className="container-wrapper pt-20">
        <div className="container overflow-hidden">
          <footer className="text-secondary">
            <div className="grid gap-12 md:grid-cols-5">
              <div className="flex flex-col gap-4 md:col-span-2">
                <Link
                  to="/"
                  aria-label="go home"
                  className="inline-flex size-fit shrink-0 items-center gap-1.5 text-3xl font-medium leading-tight"
                >
                  <SproutIcon className="text-primary pointer-events-none size-8 shrink-0 stroke-1" />
                  <span>Echobazar</span>
                </Link>

                <div className="max-w-3xs text-pretty text-sm">
                  Morbi cursus porttitor enim lobortis molestie. Duis gravida turpis dui, eget bibendum magn.
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:col-span-3">
                {links.map((link, index) => (
                  <div key={index} className="space-y-4 text-sm">
                    <span className="border-primary inline-block border-b-2 pb-4 font-medium">{link.group}</span>
                    {link.items.map((item, index) => (
                      <Link
                        key={index}
                        to={item.linkOptions.to}
                        className="text-muted-foreground hover:text-primary block duration-150"
                      >
                        <span>{item.title}</span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </footer>
        </div>
      </div>

      <div className="container-wrapper mt-12 border-t">
        <div className="container overflow-hidden">
          <div className="flex flex-wrap items-end justify-between gap-6 py-6">
            <span className="text-muted-foreground order-last block text-center text-sm md:order-first">
              Ecobazar eCommerce © {new Date().getFullYear()}. All Rights Reserved
            </span>

            <div className="order-first flex flex-wrap justify-center gap-6 text-sm md:order-last">
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X/Twitter"
                className="text-muted-foreground hover:text-primary block"
              >
                <Icons.Twitter className="size-5" />
              </Link>
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted-foreground hover:text-primary block"
              >
                <Icons.LinkedIn className="size-5" />
              </Link>
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-muted-foreground hover:text-primary block"
              >
                <Icons.Facebook className="size-5" />
              </Link>
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Threads"
                className="text-muted-foreground hover:text-primary block"
              >
                <Icons.Threads className="size-5" />
              </Link>
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-primary block"
              >
                <Icons.Instagram className="size-5" />
              </Link>
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-muted-foreground hover:text-primary block"
              >
                <Icons.TikTok className="size-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export { SiteFooter }
