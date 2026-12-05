import { BiCategory } from "react-icons/bi"
import { IoIosList } from "react-icons/io"
import { LuShoppingBasket } from "react-icons/lu"
import { MdHistory } from "react-icons/md"
import { NavLink } from "react-router-dom"

const AdminSidebar = () => {

      return (
            <nav className=" relative bg-white lg:flex flex-col gap-2 md:-mt-10 lg:mt-0">
                  <div className="hidden md:flex md:justify-between max-w-7xl items-center gap-2 px-6 py-4 text-shadow-lg font-bold">
                        <div className="hidden lg:flex items-center gap-3">
                              <LuShoppingBasket className="text-green-600 text-2xl" />
                              <h2 >Mis compras</h2>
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
            </nav >
      )
}

export default AdminSidebar