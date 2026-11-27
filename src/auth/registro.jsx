import { useState } from "react"
import { Link, useNavigate, useLocation } from "react-router"
import { useAuth } from "./authContext"

export const Registro = () => {
    const [nombre, setNombre] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmarPassword, setConfirmarPassword] = useState("")
    const [error, setError] = useState(null)
    const [cargando, setCargando] = useState(false)
    const location = useLocation()

    const { registrar, logout } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)

        if (password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres.")
            return
        }

        if (password !== confirmarPassword) {
            setError("Las contraseñas no coinciden.")
            return
        }

        setCargando(true)

        try {
            await registrar(nombre.trim(), email.trim(), password)

            // Firebase inicia sesión automáticamente al registrar.
            // Cerramos esa sesión para que el cliente no entre al panel admin.
            await logout()

            await registrar(nombre.trim(), email.trim(), password)
            await logout()

            navigate("/login", {
                replace: true,
                state: {
                    from: location.state?.from || "/carrito",
                    mensaje: "¡Cuenta creada! Ya podés iniciar sesión."
                }
            })
        } catch (err) {
            console.error("Error al registrar usuario:", err)

            if (err.code === "auth/email-already-in-use") {
                setError("Ese email ya está registrado.")
            } else if (err.code === "auth/invalid-email") {
                setError("El email ingresado no es válido.")
            } else if (err.code === "auth/weak-password") {
                setError("La contraseña es demasiado débil.")
            } else {
                setError("No se pudo crear la cuenta. Intentá nuevamente.")
            }
        } finally {
            setCargando(false)
        }
    }

    return (
        <div className="max-w-sm mx-auto px-6 py-16">
            <h1 className="text-2xl font-bold mb-2">Crear cuenta</h1>

            <p className="text-sm text-slate-500 mb-6">
                Registrate para crear tu cuenta de cliente.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Nombre completo
                    </label>
                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                        minLength={2}
                        autoComplete="name"
                        className="w-full border rounded px-3 py-2"
                        placeholder="Tu nombre"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                        className="w-full border rounded px-3 py-2"
                        placeholder="nombre@ejemplo.com"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">
                        Contraseña
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                        autoComplete="new-password"
                        className="w-full border rounded px-3 py-2"
                        placeholder="Mínimo 6 caracteres"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">
                        Confirmar contraseña
                    </label>
                    <input
                        type="password"
                        value={confirmarPassword}
                        onChange={(e) => setConfirmarPassword(e.target.value)}
                        required
                        minLength={6}
                        autoComplete="new-password"
                        className="w-full border rounded px-3 py-2"
                        placeholder="Repetí tu contraseña"
                    />
                </div>

                {error && (
                    <p role="alert" className="text-red-600 text-sm">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={cargando}
                    className="bg-slate-800 text-white py-2 rounded hover:bg-slate-700 disabled:opacity-50"
                >
                    {cargando ? "Creando cuenta..." : "Registrarme"}
                </button>
            </form>

            <p className="text-sm text-center text-slate-600 mt-6">
                ¿Ya tenés una cuenta?{" "}
                <Link to="/login" className="font-semibold underline">
                    Iniciá sesión
                </Link>
            </p>
        </div>
    )
}