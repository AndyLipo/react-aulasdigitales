
import { Link, useNavigate } from "react-router"
import { useAuth } from "./AuthContext"

export const RutaCarrito = ({ children }) => {
    const { usuario, cargando } = useAuth()
    const navigate = useNavigate()

    if (cargando) {
        return (
            <p className="text-center mt-12">
                Verificando sesión...
            </p>
        )
    }

    if (!usuario) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="titulo-carrito"
                    className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 sm:p-8 text-center"
                >
                    <div className="flex justify-center mb-4">
                        <div className="bg-slate-100 rounded-full p-4">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-10 h-10 text-slate-700"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.7}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 3h2l2.4 12.2a2 2 0 002 1.6h8.8a2 2 0 002-1.6L22 8H6"
                                />
                                <circle cx="10" cy="21" r="1" />
                                <circle cx="18" cy="21" r="1" />
                            </svg>
                        </div>
                    </div>

                    <h2
                        id="titulo-carrito"
                        className="text-2xl font-bold text-slate-800 mb-3"
                    >
                        ¡Un paso más para tu compra!
                    </h2>

                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        Para consultar tu carrito y continuar con tu compra,
                        necesitás crear una cuenta o iniciar sesión.
                    </p>

                    <div className="flex flex-col gap-3">
                        <Link
                            to="/registro"
                            state={{ from: "/carrito" }}
                            className="w-full bg-slate-800 text-white py-3 rounded-lg font-semibold hover:bg-slate-700 transition-colors"
                        >
                            Crear mi cuenta
                        </Link>

                        <Link
                            to="/login"
                            state={{ from: "/carrito" }}
                            className="w-full border border-slate-300 text-slate-700 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors"
                        >
                            Ya tengo una cuenta
                        </Link>

                        <button
                            type="button"
                            onClick={() => navigate("/productos")}
                            className="text-sm text-slate-500 hover:text-slate-800 underline mt-2"
                        >
                            Seguir comprando
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return children
}
