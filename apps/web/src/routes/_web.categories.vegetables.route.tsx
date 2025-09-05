import { createFileRoute, Outlet } from "@tanstack/react-router"

export const vetgetables = [
  {
    id: "VGB-00001",
    title: "Red Chili",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/red-chili.png",
      alt: "Red Chili",
    },
  },
  {
    id: "VGB-00002",
    title: "Big Potatoes",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/big-potatoes.png",
      alt: "Big Potatoes",
    },
  },
  {
    id: "VGB-00003",
    title: "Chaines Cabbage",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/chaines-cabbage.png",
      alt: "Chaines Cabbage",
    },
  },
  {
    id: "VGB-00004",
    title: "Ladies Finger",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: true,
    img: {
      url: "/images/vetgetables/corn.png",
      alt: "Corn",
    },
  },
  {
    id: "VGB-00005",
    title: "Red Tomato",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/red-tomato.png",
      alt: "Red Tomato",
    },
  },
  {
    id: "VGB-00006",
    title: "Eggplant",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/eggplant.png",
      alt: "Eggplant",
    },
  },
  {
    id: "VGB-00007",
    title: "Fresh Cauliflower",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/fresh-cauliflower.png",
      alt: "Fresh Cauliflower",
    },
  },
  {
    id: "VGB-00008",
    title: "Green Apple",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/green-apple.png",
      alt: "Green Apple",
    },
  },
  {
    id: "VGB-00009",
    title: "Fresh Mango",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/fresh-mango.png",
      alt: "Fresh Mango",
    },
  },
  {
    id: "VGB-00010",
    title: "Green Capsicum",
    price: 14.99,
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
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/green-chili.png",
      alt: "Green Chili",
    },
  },
  {
    id: "VGB-00012",
    title: "Green Cucumber",
    price: 14.99,
    isDiscounted: true,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/green-cucumber.png",
      alt: "Green Cucumber",
    },
  },
  {
    id: "VGB-00013",
    title: "Corn",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/corn.png",
      alt: "Corn",
    },
  },
  {
    id: "VGB-00014",
    title: "Green Lattice",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/green-lattice.png",
      alt: "Green Lattice",
    },
  },
  {
    id: "VGB-00015",
    title: "Ladies Finger",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/ladies-finger.png",
      alt: "Ladies Finger",
    },
  },
  {
    id: "VGB-00016",
    title: "Green Capsicum",
    price: 14.99,
    isDiscounted: false,
    discountPrice: 0,
    isOutOfStock: false,
    img: {
      url: "/images/vetgetables/red-capsicum.png",
      alt: "Red Capsicum",
    },
  },
]

export const Route = createFileRoute("/_web/categories/vegetables")({
  beforeLoad: () => ({ getTitle: () => "Vetgetables" }),
  component: RouteComponent,
})

function RouteComponent() {
  return <Outlet />
}
