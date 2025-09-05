import { createFileRoute, Outlet } from "@tanstack/react-router"
import z from "zod"

export const statuses = [
  {
    value: "processing",
    label: "Processing",
  },
  {
    value: "on the way",
    label: "On the way",
  },
  {
    value: "completed",
    label: "Completed",
  },
]

export const recentOrders = [
  {
    id: "ORD-00001",
    date: "8 Sep, 2020",
    total: 135,
    quantity: 17,
    status: "processing",
    products: [
      {
        id: "VGB-00001",
        title: "Red Chili",
        price: 14.99,
        quantity: 5,
        isDiscounted: false,
        discountPrice: 0,
        isOutOfStock: false,
        img: {
          url: "/images/vetgetables/red-chili.png",
          alt: "Red Chili",
        },
      },
      {
        id: "VGB-00010",
        title: "Green Capsicum",
        price: 14.99,
        quantity: 2,
        isDiscounted: false,
        discountPrice: 0,
        isOutOfStock: false,
        img: {
          url: "/images/vetgetables/green-capsicum.png",
          alt: "Green Capsicum",
        },
      },
      {
        id: "VGB-00011",
        title: "Green Chili",
        price: 14.99,
        quantity: 10,
        isDiscounted: false,
        discountPrice: 0,
        isOutOfStock: false,
        img: {
          url: "/images/vetgetables/green-chili.png",
          alt: "Green Chili",
        },
      },
    ],
  },
  {
    id: "ORD-00002",
    date: "24 May, 2020",
    total: 25,
    quantity: 1,
    status: "on the way",
  },
  {
    id: "ORD-00003",
    date: "22 Oct, 2020",
    total: 250,
    quantity: 4,
    status: "completed",
  },
  {
    id: "ORD-00004",
    date: "1 Feb, 2020",
    total: 35,
    quantity: 1,
    status: "completed",
  },
  {
    id: "ORD-00005",
    date: "21 Sep, 2020",
    total: 578,
    quantity: 13,
    status: "completed",
  },
  {
    id: "ORD-00006",
    date: "22 Oct, 2020",
    total: 345,
    quantity: 7,
    status: "completed",
  },
]

export const orderSchema = z.object({
  id: z.string(),
  date: z.string(),
  total: z.number(),
  status: z.string(),
})

export const Route = createFileRoute("/_web/accounts/order-histories")({
  beforeLoad: () => ({ getTitle: () => "Order History" }),
  component: RouteComponent,
})

function RouteComponent() {
  return <Outlet />
}
