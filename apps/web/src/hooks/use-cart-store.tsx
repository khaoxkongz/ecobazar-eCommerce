import * as React from "react"

type Vetgetable = {
  id: string
  title: string
  description: string
  price: number
  isOutOfStock: boolean
  isDiscount: boolean
  discountPrice: number
  quantity: number
  img: {
    url: string
    alt: string
  }
}

type CartContextProps = {
  open: boolean
  carts: Vetgetable[]
  setOpen: (value: boolean) => void
  addToCart: (value: Vetgetable) => void
  removeFromCart: (itemId: string) => void
  updateQuantity: (productId: string, newQuantity: number) => void
}

const CartContext = React.createContext<CartContextProps | null>(null)

function useCart() {
  const context = React.useContext(CartContext)

  if (!context) {
    throw new Error("useCart must be used within a <Cart />")
  }

  return context
}

function CartStore({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const [carts, setCarts] = React.useState<Vetgetable[]>(() => {
    const localData = localStorage.getItem("cartItems")
    return localData ? JSON.parse(localData) : []
  })

  React.useMemo(() => {
    localStorage.setItem("cartItems", JSON.stringify(carts))
  }, [carts])

  function addToCart(vetgetable: Vetgetable) {
    setCarts((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === vetgetable.id)

      if (existingItem) {
        return prevItems.map((item) => (item.id === vetgetable.id ? { ...item, quantity: item.quantity + 1 } : item))
      } else {
        return [...prevItems, vetgetable]
      }
    })
  }

  function updateQuantity(vetgetableId: string, newQuantity: number) {
    setCarts((prevItems) => {
      if (newQuantity <= 0) {
        return prevItems.filter((item) => item.id !== vetgetableId)
      }
      return prevItems.map((item) => (item.id === vetgetableId ? { ...item, quantity: newQuantity } : item))
    })
  }

  function removeFromCart(itemId: string) {
    setCarts((prevItems) => prevItems.filter((item) => item.id !== itemId))
  }

  return (
    <CartContext.Provider
      value={{
        open,
        carts,
        setOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export { CartStore, useCart }
