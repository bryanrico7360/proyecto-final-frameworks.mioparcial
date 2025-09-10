import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-gray-100 border-t mt-12">
      <div className="max-w-6xl mx-auto px-4 py-6 text-center">
        <p className="font-bold text-lg">EcoShop</p>
        <p className="text-sm text-gray-600">Tu tienda online de confianza</p>

        <div className="flex justify-center gap-6 mt-4">
          <Link href="/">Inicio</Link>
          <Link href="/productos">Catálogo</Link>
          <Link href="/carrito">Carrito</Link>
        </div>

        <p className="text-xs text-gray-500 mt-6">
          © 2025 EcoShop. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
