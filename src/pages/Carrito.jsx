
import { useState } from "react"
import { Link } from "react-router"
import { useCarrito } from "../carrito/carritoContext"

export const Carrito = () => {
    const {
        items,
        eliminarDelCarrito,
        incrementarCantidad,
        decrementarCantidad,
        vaciarCarrito,
        precioTotal
    } = useCarrito()

    const [productoAEliminar, setProductoAEliminar] = useState(null)

    const confirmarEliminacion = () => {
        if (productoAEliminar) {
            eliminarDelCarrito(productoAEliminar.id)
            setProductoAEliminar(null)
        }
    }

    if (items.length === 0) {
        return (
            <div className="text-center px-6 py-24">
                <h1 className="text-2xl font-bold text-slate-800">
                    Tu carrito está vacío
                </h1>

                <Link
                    to="/productos"
                    className="inline-block mt-6 bg-slate-800 text-white px-6 py-3 rounded hover:bg-slate-700"
                >
                    Ver productos
                </Link>
            </div>
        )
    }

    return (
        <div className="max-w-3xl mx-auto px-6 py-10">
            <h1 className="text-2xl font-bold mb-6">
                Carrito de compras
            </h1>

            <div className="flex flex-col gap-3">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border rounded-lg px-4 py-3"
                    >
                        <div className="flex items-center gap-4">
                            <img
                                src={item.imagen}
                                alt={item.nombre}
                                className="w-14 h-14 object-contain bg-white border rounded"
                            />

                            <div>
                                <p className="font-medium">{item.nombre}</p>

                                <p className="text-sm text-slate-500">
                                    ${item.precio.toLocaleString("es-AR")} c/u
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4">
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => decrementarCantidad(item.id)}
                                    className="w-8 h-8 rounded border hover:bg-slate-100 font-bold cursor-pointer"
                                    aria-label={`Disminuir cantidad de ${item.nombre}`}
                                >
                                    −
                                </button>

                                <span className="font-semibold min-w-6 text-center">
                                    {item.cantidad}
                                </span>

                                <button
                                    onClick={() => incrementarCantidad(item.id)}
                                    disabled={item.cantidad >= (item.stock ?? Infinity)}
                                    className="w-8 h-8 rounded border hover:bg-slate-100 font-bold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                    aria-label={`Aumentar cantidad de ${item.nombre}`}
                                >
                                    +
                                </button>
                            </div>

                            <p className="font-semibold">
                                ${(item.precio * item.cantidad).toLocaleString("es-AR")}
                            </p>

                            <button
                                onClick={() => setProductoAEliminar(item)}
                                className="text-sm px-3 py-1 rounded border border-red-300 text-red-600 hover:bg-red-50"
                            >
                                Quitar
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 border-t pt-4">
                <button
                    onClick={vaciarCarrito}
                    className="text-sm px-4 py-2 rounded border hover:bg-slate-100"
                >
                    Vaciar carrito
                </button>

                <p className="text-xl font-bold">
                    Total: ${precioTotal.toLocaleString("es-AR")}
                </p>
            </div>

            <div className="mt-6">
                <Link
                    to="/productos"
                    className="text-sm text-slate-600 hover:text-slate-900 underline"
                >
                    Seguir comprando
                </Link>
            </div>

            {/* Modal de confirmación */}
            {productoAEliminar && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="titulo-confirmacion"
                        className="bg-white w-full max-w-sm rounded-xl shadow-xl p-6"
                    >
                        <h2
                            id="titulo-confirmacion"
                            className="text-lg font-bold text-slate-800 mb-3"
                        >
                            ¿Eliminar producto?
                        </h2>

                        <p className="text-sm text-slate-600 mb-6">
                            ¿Estás seguro de que querés quitar
                            <strong> {productoAEliminar.nombre} </strong>
                            del carrito?
                        </p>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setProductoAEliminar(null)}
                                className="px-4 py-2 rounded-lg border text-slate-700 hover:bg-slate-100"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={confirmarEliminacion}
                                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                            >
                                Sí, eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
