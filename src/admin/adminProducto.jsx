
import { useEffect, useState } from "react"
import { ProductoForm } from "./ProductoForm"
import {
    getProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../firebase/productosService"

export const AdminProductos = () => {
    const [productos, setProductos] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)
    const [productoEditando, setProductoEditando] = useState(null)
    const [mostrandoForm, setMostrandoForm] = useState(false)

    // Estados para eliminación
    const [productoAEliminar, setProductoAEliminar] = useState(null)
    const [eliminando, setEliminando] = useState(false)

    // Cargar productos desde Firebase
    const cargarProductos = async () => {
        setCargando(true)
        setError(null)

        try {
            const data = await getProductos()
            setProductos(data)
        } catch (err) {
            console.error("Error al cargar productos:", err)
            setError("No se pudieron cargar los productos. Verificá tu conexión e intentá nuevamente.")
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => {
        cargarProductos()
    }, [])

    // Crear o actualizar productos
    const handleGuardar = async (datos) => {
        setError(null)

        try {
            if (productoEditando) {
                await actualizarProducto(productoEditando.id, datos)
            } else {
                await crearProducto(datos)
            }

            setMostrandoForm(false)
            setProductoEditando(null)

            await cargarProductos()
        } catch (err) {
            console.error("Error al guardar producto:", err)
            setError("No se pudo guardar el producto. Intentá nuevamente.")
        }
    }

    // Editar producto
    const handleEditar = (producto) => {
        setError(null)
        setProductoEditando(producto)
        setMostrandoForm(true)
    }

    // Abrir modal de confirmación
    const handleEliminar = (producto) => {
        setError(null)
        setProductoAEliminar(producto)
    }

    // Confirmar eliminación
    const confirmarEliminacion = async () => {
        if (!productoAEliminar || eliminando) return

        setEliminando(true)
        setError(null)

        try {
            await eliminarProducto(productoAEliminar.id)

            setProductoAEliminar(null)

            await cargarProductos()
        } catch (err) {
            console.error("Error al eliminar producto:", err)
            setError("No se pudo eliminar el producto. Intentá nuevamente.")
        } finally {
            setEliminando(false)
        }
    }

    // Crear nuevo producto
    const handleNuevo = () => {
        setError(null)
        setProductoEditando(null)
        setMostrandoForm(true)
    }

    // Cancelar formulario
    const handleCancelar = () => {
        setMostrandoForm(false)
        setProductoEditando(null)
        setError(null)
    }

    // Indicador de carga inicial
    if (cargando && productos.length === 0) {
        return (
            <div className="w-full px-4 py-12 flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin" />

                <p className="text-center text-slate-600">
                    Cargando productos...
                </p>
            </div>
        )
    }

    return (
        <section className="w-full min-w-0 px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
            <div className="w-full min-w-0">

                {/* Encabezado */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                    <h1 className="text-xl sm:text-2xl font-bold">
                        Administración de productos
                    </h1>

                    {!mostrandoForm && (
                        <button
                            onClick={handleNuevo}
                            className="w-full sm:w-auto bg-slate-800 text-white text-sm sm:text-base px-4 py-2 rounded hover:bg-slate-700 transition-colors"
                        >
                            + Nuevo producto
                        </button>
                    )}
                </div>

                {/* Mensajes de error */}
                {error && (
                    <div
                        role="alert"
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-4 text-sm"
                    >
                        <p>{error}</p>

                        {!mostrandoForm && (
                            <button
                                type="button"
                                onClick={cargarProductos}
                                disabled={cargando}
                                className="font-semibold underline hover:text-red-800 disabled:opacity-50"
                            >
                                {cargando ? "Reintentando..." : "Reintentar"}
                            </button>
                        )}
                    </div>
                )}

                {/* Formulario */}
                {mostrandoForm ? (
                    <div className="w-full min-w-0 bg-slate-50 border rounded-lg p-4 sm:p-6 mb-6">
                        <h2 className="font-semibold mb-4">
                            {productoEditando
                                ? "Editar producto"
                                : "Nuevo producto"}
                        </h2>

                        <ProductoForm
                            productoInicial={productoEditando}
                            onGuardar={handleGuardar}
                            onCancelar={handleCancelar}
                        />
                    </div>
                ) : (

                    /* Listado */
                    <div className="w-full flex flex-col gap-3">

                        {/* Indicador de actualización */}
                        {cargando && (
                            <p className="text-sm text-slate-500">
                                Actualizando listado...
                            </p>
                        )}

                        {productos.length === 0 && !error ? (
                            <div className="text-center py-12 border rounded-lg">
                                <p className="text-slate-500">
                                    No hay productos registrados.
                                </p>
                            </div>
                        ) : (
                            productos.map((producto) => (
                                <div
                                    key={producto.id}
                                    className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border rounded-lg p-3 sm:px-4 sm:py-3"
                                >
                                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                                        <img
                                            src={producto.imagen}
                                            alt={producto.nombre}
                                            className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 object-contain bg-white border rounded"
                                        />

                                        <div className="min-w-0">
                                            <p className="font-medium text-sm sm:text-base break-words">
                                                {producto.nombre}
                                            </p>

                                            <p className="text-xs sm:text-sm text-slate-500">
                                                ${producto.precio.toLocaleString("es-AR")} · Stock: {producto.stock}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                                        <button
                                            onClick={() => handleEditar(producto)}
                                            className="w-full sm:w-auto text-xs sm:text-sm px-3 py-2 rounded border hover:bg-slate-100 transition-colors"
                                        >
                                            Editar
                                        </button>

                                        <button
                                            onClick={() => handleEliminar(producto)}
                                            className="w-full sm:w-auto text-xs sm:text-sm px-3 py-2 rounded border border-red-300 text-red-600 hover:bg-red-50 transition-colors"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {/* Modal de confirmación */}
            {productoAEliminar && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="titulo-eliminar"
                        className="bg-white w-full max-w-md rounded-xl shadow-2xl p-6"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-100 text-red-600 text-xl font-bold">
                                !
                            </div>

                            <h2
                                id="titulo-eliminar"
                                className="text-lg font-bold text-slate-800"
                            >
                                Confirmar eliminación
                            </h2>
                        </div>

                        <p className="text-sm text-slate-600 mb-2">
                            ¿Estás seguro de que querés eliminar este producto?
                        </p>

                        <p className="font-semibold text-slate-800 mb-4">
                            {productoAEliminar.nombre}
                        </p>

                        <p className="text-xs text-red-600 mb-6">
                            Esta acción no se puede deshacer.
                        </p>

                        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setProductoAEliminar(null)}
                                disabled={eliminando}
                                className="px-4 py-2 rounded-lg border text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-50"
                            >
                                Cancelar
                            </button>

                            <button
                                type="button"
                                onClick={confirmarEliminacion}
                                disabled={eliminando}
                                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors disabled:opacity-50"
                            >
                                {eliminando
                                    ? "Eliminando..."
                                    : "Confirmar eliminación"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}
