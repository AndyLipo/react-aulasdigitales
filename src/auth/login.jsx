import { useState } from "react"
import { useNavigate, useLocation, Link } from "react-router"
import { useAuth } from "./authContext"

export const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(null)
    const [cargando, setCargando] = useState(false)
    const location = useLocation()

    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)
        setCargando(true)

        try {
            await login(email, password)
            const esAdministrador = email.trim().toLowerCase() === "admin@admin.com"

            if (esAdministrador) {
                navigate("/admin", { replace: true })
            } else {
                navigate(location.state?.from || "/", { replace: true })
            }
        } catch (err) {
            console.error(err)
            setError("Email o contraseña incorrectos.")
        } finally {
            setCargando(false)
        }
    }
    const [mostrarModal, setMostrarModal] = useState(
        Boolean(location.state?.mensaje)
    )

    const cerrarModal = () => {
        setMostrarModal(false)

        // Limpiar el mensaje para que no vuelva a aparecer al recargar
        navigate(location.pathname, {
            replace: true,
            state: {
                from: location.state?.from || "/carrito"
            }
        })
    }

    return (
        <div className="max-w-sm mx-auto px-6 py-16">
            <h1 className="text-2xl font-bold mb-6">Iniciar sesión</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Contraseña</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full border rounded px-3 py-2"
                    />
                </div>

                {error && <p className="text-red-600 text-sm">{error}</p>}

                <button
                    type="submit"
                    disabled={cargando}
                    className="bg-slate-800 text-white py-2 rounded hover:bg-slate-700 disabled:opacity-50"
                >
                    {cargando ? "Ingresando..." : "Ingresar"}
                </button>
            </form>
            <p className="text-sm text-center text-slate-600 mt-6">
                ¿No tenés una cuenta?{" "}
                <Link
                    to="/registro"
                    className="font-semibold underline hover:text-slate-900"
                >
                    Registrate
                </Link>
            </p>

            {mostrarModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-7 text-center shadow-2xl">

                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-9 w-9 text-green-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>

                        <h2 className="mb-2 text-xl font-bold text-slate-800">
                            ¡Cuenta creada con éxito!
                        </h2>

                        <p className="mb-6 text-sm leading-relaxed text-slate-600">
                            Tu cuenta fue registrada correctamente.
                            Ahora podés iniciar sesión con tu correo electrónico
                            y contraseña.
                        </p>

                        <button
                            type="button"
                            onClick={cerrarModal}
                            className="w-full rounded-lg bg-slate-800 px-4 py-3 font-semibold text-white transition hover:bg-slate-700"
                        >
                            Ir a iniciar sesión
                        </button>
                    </div>
                </div>
            )}

        </div>
    )
}