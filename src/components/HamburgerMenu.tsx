import { useState } from "react"
import { BiCategory } from "react-icons/bi"
import { GiHamburgerMenu } from "react-icons/gi"
import { IoIosList, IoMdClose } from "react-icons/io"
import { MdHistory } from "react-icons/md"
import { NavLink } from "react-router-dom"

const HamburgerMenu = () => {
      const [isOpen, setIsOpen] = useState(false)

      return (
            <>
                  {/* Mobile button */}
                  <div className="flex gap-5 items-center">
                        <button
                              onClick={() => setIsOpen(!isOpen)}
                              className="lg:hidden flex gap-4 items-center"
                              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                              aria-expanded={isOpen}
                        >
                              {isOpen ? <IoMdClose className="text-2xl" /> : <GiHamburgerMenu className="text-2xl" />}
                        </button>

                  </div>

                  {/* Animated mobile menu */}
                  <div
                        className={`
                                              absolute left-0 top-full w-full bg-white shadow-md
                                              transition-all duration-300 ease-in-out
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
            </>
      )
}

export default HamburgerMenu