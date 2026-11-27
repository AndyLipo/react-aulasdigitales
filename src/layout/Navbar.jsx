
import { useState } from "react"
import { NavLink, useNavigate } from "react-router"
import { NavInicio } from "../header/NavInicio"
import { NavSobreNosotros } from "../header/NavSobreNosotros"
import { NavProductos } from "../header/NavProductos"
import { NavCarrito } from "../header/NavCarrito"
import { useAuth } from "../auth/authContext"
import Logo from "../assets/react.svg"

export const Navbar = () => {
    const { usuario, logout } = useAuth()
    const navigate = useNavigate()
    const [menuAbierto, setMenuAbierto] = useState(false)

    const esAdministrador = usuario?.email === "admin@admin.com"

    const linkClass = ({ isActive }) =>
        `px-3 py-2 rounded transition-colors ${isActive
            ? "active"
            : "text-slate-200 hover:text-white"
        }`

    const handleLogout = async () => {
        try {
            await logout()
            setMenuAbierto(false)
            navigate("/")
        } catch (error) {
            console.error("Error al cerrar sesión:", error)
        }
    }

    const cerrarMenu = () => {
        setMenuAbierto(false)
    }

    return (
        <nav className="bg-slate-800 px-4 sm:px-6 py-4 shadow-md">
            <div className="flex items-center justify-between">

                {/* Logo */}
                <NavLink to="/" onClick={cerrarMenu}>
                    <img
                        src={Logo}
                        alt="Logo TiendaShop"
                        className="h-10 w-auto"
                    />
                </NavLink>

                {/* Navegación desktop */}
                <div className="hidden md:flex items-center justify-center gap-4 lg:gap-8 flex-1">
                    <NavLink to="/" className={linkClass}>
                        <NavInicio />
                    </NavLink>

                    <NavLink to="/sobre-nosotros" className={linkClass}>
                        <NavSobreNosotros />
                    </NavLink>

                    <NavLink to="/productos" className={linkClass}>
                        <NavProductos />
                    </NavLink>

                    {esAdministrador && (
                        <NavLink to="/admin" className={linkClass}>
                            Admin
                        </NavLink>
                    )}
                </div>

                {/* Carrito y sesión desktop */}
                <div className="hidden md:flex items-center gap-3 lg:gap-4">
                    <NavLink to="/carrito" className={linkClass}>
                        <NavCarrito />
                    </NavLink>

                    {usuario ? (
                        <button
                            onClick={handleLogout}
                            className="text-sm text-slate-200 hover:text-white underline whitespace-nowrap"
                        >
                            Cerrar sesión
                        </button>
                    ) : (
                        <>
                            <NavLink to="/login" className={linkClass}>
                                Ingresar
                            </NavLink>

                            <NavLink to="/registro" className={linkClass}>
                                Registrarse
                            </NavLink>
                        </>
                    )}
                </div>

                {/* Botón hamburguesa mobile */}
                <button
                    type="button"
                    onClick={() => setMenuAbierto(!menuAbierto)}
                    className="md:hidden flex items-center justify-center p-2 text-slate-200 hover:text-white"
                    aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={menuAbierto}
                >
                    {menuAbierto ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-7 w-7"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-7 w-7"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    )}
                </button>
            </div>

            {/* Menú desplegable mobile */}
            {menuAbierto && (
                <div className="md:hidden mt-4 border-t border-slate-700 pt-4">
                    <div className="flex flex-col gap-2">

                        <NavLink
                            to="/"
                            className={linkClass}
                            onClick={cerrarMenu}
                        >
                            <NavInicio />
                        </NavLink>

                        <NavLink
                            to="/sobre-nosotros"
                            className={linkClass}
                            onClick={cerrarMenu}
                        >
                            <NavSobreNosotros />
                        </NavLink>

                        <NavLink
                            to="/productos"
                            className={linkClass}
                            onClick={cerrarMenu}
                        >
                            <NavProductos />
                        </NavLink>

                        {esAdministrador && (
                            <NavLink
                                to="/admin"
                                className={linkClass}
                                onClick={cerrarMenu}
                            >
                                Admin
                            </NavLink>
                        )}

                        <NavLink
                            to="/carrito"
                            className={linkClass}
                            onClick={cerrarMenu}
                        >
                            <NavCarrito />
                        </NavLink>

                        {usuario ? (
                            <button
                                onClick={handleLogout}
                                className="text-left px-3 py-2 text-slate-200 hover:text-white underline"
                            >
                                Cerrar sesión
                            </button>
                        ) : (
                            <>
                                <NavLink
                                    to="/login"
                                    className={linkClass}
                                    onClick={cerrarMenu}
                                >
                                    Ingresar
                                </NavLink>

                                <NavLink
                                    to="/registro"
                                    className={linkClass}
                                    onClick={cerrarMenu}
                                >
                                    Registrarse
                                </NavLink>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    )
}
