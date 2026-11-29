import { useState } from "react"
import { BiCategory } from "react-icons/bi"
import { GiHamburgerMenu } from "react-icons/gi"
import { IoIosList, IoMdClose } from "react-icons/io"
import { LuShoppingBasket } from "react-icons/lu"
import { MdHistory } from "react-icons/md"
import CartProducts from "../CartProducts"
import { NavLink } from "react-router-dom"

const AdminSidebar = () => {
      const [isOpen, setIsOpen] = useState(false)

      return (
            <nav className="relative bg-white flex flex-col gap-2">
                  <div className="hidden md:flex md:justify-between max-w-7xl items-center gap-2 px-6 py-4 text-shadow-lg font-bold">
                        <div className="flex items-center gap-3">
                              <LuShoppingBasket className="text-green-600 text-2xl" />
                              <h2 >Mis compras</h2>
                        </div>
                        <div className="lg:hidden flex items-center gap-8">
                              <CartProducts />
                        </div>
                  </div>
                  {/* Menú desktop */}
                  <ul className="hidden lg:flex flex-col gap-2">
                        <li>
                              <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                          `flex items-center gap-3 rounded-lg p-3 transition-colors ${isActive
                                                ? "text-green-600 bg-gray-100"
                                                : "text-gray-600 hover:text-green-600 hover:bg-gray-100"
                                          }`
                                    }
                              >
                                    <IoIosList size={20} />
                                    Mis compras
                              </NavLink>
                        </li>
                        <li>
                              <NavLink
                                    to="/proximas-compras"
                                    className={({ isActive }) =>
                                          `flex items-center gap-3 rounded-lg p-3 transition-colors ${isActive
                                                ? "text-green-600 bg-gray-100"
                                                : "text-gray-600 hover:text-green-600 hover:bg-gray-100"
                                          }`
                                    }
                              >
                                    <BiCategory size={20} />
                                    Próximas compras
                              </NavLink>
                        </li>
                        <li>
                              <NavLink
                                    to="/historial"
                                    className={({ isActive }) =>
                                          `flex items-center gap-3 rounded-lg p-3 transition-colors ${isActive
                                                ? "text-green-600 bg-gray-100"
                                                : "text-gray-600 hover:text-green-600 hover:bg-gray-100"
                                          }`
                                    }
                              >
                                    <MdHistory size={20} />
                                    Historial
                              </NavLink>
                        </li>
                  </ul>

                  {/* Mobile button */}
                  <div className="flex gap-5 items-center md:hidden">
                        <button
                              onClick={() => setIsOpen(!isOpen)}
                              className="lg:hidden flex gap-4 items-center"
                              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                              aria-expanded={isOpen}
                        >
                              {isOpen ? <IoMdClose /> : <GiHamburgerMenu />}
                        </button>
                        <span className="flex w-full px-4 items-center gap-2 justify-between">
                              <h2 className="text-md font-semibold text-shadow-lg">Mi lista de compras</h2>
                              <div>
                                    <CartProducts />
                              </div>
                        </span>
                  </div>

                  {/* Animated mobile menu */}
                  <div
                        className={`
                                  absolute left-0 top-full w-full bg-white shadow-md
                                  transition-all duration-300 ease-in-out md:hidden
                                  ${isOpen
                                    ? "translate-y-0 opacity-100"
                                    : "-translate-y-4 opacity-0 pointer-events-none"
                              }
                                  `}
                  >
                        <ul className="flex flex-col gap-4 px-6 py-5">
                              <li>
                                    <NavLink
                                          to="/"
                                          className="flex items-center gap-3 hover:text-green-600 hover:bg-gray-100 hover:rounded-xs"
                                          onClick={() => setIsOpen(false)}
                                    >
                                          <IoIosList />
                                          Mis Compras
                                    </NavLink>
                              </li>
                              <li>
                                    <NavLink
                                          to="/proximas-compras"
                                          className="flex items-center gap-3 hover:text-green-600 hover:bg-gray-100 hover:rounded-xs"
                                          onClick={() => setIsOpen(false)}
                                    >
                                          <BiCategory />
                                          Próximas compras
                                    </NavLink>

                              </li>
                              <li>
                                    <NavLink
                                          to="/"
                                          className="flex items-center gap-3 hover:text-green-600 hover:bg-gray-100 hover:rounded-xs"
                                          onClick={() => setIsOpen(false)}
                                    >
                                          <MdHistory />
                                          Historial
                                    </NavLink>
                              </li>
                        </ul>
                  </div>
            </nav >
      )
}

export default AdminSidebar