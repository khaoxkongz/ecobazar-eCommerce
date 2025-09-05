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

type FavoritesContextProps = {
  favorites: Vetgetable[]
  toggleFavorite: (value: Vetgetable) => void
  removeFavorite: (vetgetableId: string) => void
}

const FavoritesContext = React.createContext<FavoritesContextProps | null>(null)

function useFavorites() {
  const context = React.useContext(FavoritesContext)

  if (!context) {
    throw new Error("useFavorites must be used within a <FavortiesProvider />")
  }

  return context
}

function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = React.useState<Vetgetable[]>(() => {
    const localData = localStorage.getItem("favorties-items")
    return localData ? JSON.parse(localData) : []
  })

  React.useMemo(() => {
    localStorage.setItem("favorties-items", JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = React.useCallback((item: Vetgetable) => {
    setFavorites((prevFavorites) =>
      prevFavorites.some((favItem) => favItem.id === item.id)
        ? prevFavorites.filter((favItem) => favItem.id !== item.id)
        : [...prevFavorites, item]
    )
  }, [])

  const removeFavorite = React.useCallback((itemId: string) => {
    setFavorites((prevFavorites) => prevFavorites.filter((item) => item.id !== itemId))
  }, [])

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        removeFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export { FavoritesProvider, useFavorites }
