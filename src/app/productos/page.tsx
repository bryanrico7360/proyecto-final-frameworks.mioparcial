"use client"

import { useEffect, useState } from "react"
import { ProductCard, Product } from "@/components/common/product-card"

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/productos")
        const data = await res.json()
        setProducts(data)
      } catch (error) {
        console.error("❌ Error al cargar productos:", error)
      }
    }
    fetchProducts()
  }, [])

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Catálogo de Productos
        </h1>
        <p className="text-muted-foreground">
          Descubre nuestra selección de productos disponibles
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground py-12">
          No hay productos disponibles en este momento
        </p>
      )}
    </div>
  )
}
