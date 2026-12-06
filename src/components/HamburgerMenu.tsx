import { useState } from "react"
import { BiCategory } from "react-icons/bi"
import { GiHamburgerMenu } from "react-icons/gi"
import { IoIosList, IoMdClose } from "react-icons/io"
import { MdHistory } from "react-icons/md"
import { NavLink } from "react-router-dom"

const HamburgerMenu = () => {
      const [isOpen, setIsOpen] = useState(false)

      return (
            <div className="relative">
                  {/* Mobile button */}
                  <div className="fixed top-5 right-5 z-100 flex gap-5 items-center">
                        <button
                              onClick={() => setIsOpen(!isOpen)}
                              className="lg:hidden flex gap-4 items-center"
                              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                              aria-expanded={isOpen}
                        >
                              {isOpen ? <IoMdClose className="text-2xl text-white" /> : <GiHamburgerMenu className="text-2xl" />}
                        </button>

                  </div>

                  {/* Animated mobile menu */}
                  <div
                        className={`
                                              fixed top-3 left-0 z-50 w-full bg-green-700 rounded-lg shadow-xl
                                              transition-transform duration-300 ease-in-out
                                              ${isOpen
                                    ? "translate-x-0 visible"
                                    : "translate-x-full invisible"
                              }
                                              `}
                  >
                        <ul className="flex flex-col gap-4 px-6 py-5">
                              <li>
                                    <NavLink
                                          to="/"
                                          className="inline-flex items-center gap-3 px-2 text-gray-300 hover:text-green-600 hover:bg-gray-100 hover:rounded-md"
                                          onClick={() => setIsOpen(false)}
                                    >
                                          <IoIosList size={20} />
                                          Mis Compras
                                    </NavLink>
                              </li>
                              <li>
                                    <NavLink
                                          to="/proximas-compras"
                                          className="inline-flex items-center gap-3 px-2 text-gray-300 hover:text-green-600 hover:bg-gray-100 hover:rounded-md"
                                          onClick={() => setIsOpen(false)}
                                    >
                                          <BiCategory size={20} />
                                          Próximas compras
                                    </NavLink>

                              </li>
                              <li>
                                    <NavLink
                                          to="/"
                                          className="inline-flex items-center gap-3 px-2 text-gray-300 hover:text-green-600 hover:bg-gray-100 hover:rounded-md"
                                          onClick={() => setIsOpen(false)}
                                    >
                                          <MdHistory size={20} />
                                          Historial
                                    </NavLink>
                              </li>
                        </ul>
                  </div>
            </div>
      )
}

export default HamburgerMenu