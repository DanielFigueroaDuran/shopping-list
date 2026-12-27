//import { BiCategory } from "react-icons/bi"
import { BsCalendarDate } from "react-icons/bs"
import { GiHouse } from "react-icons/gi"
//import { IoIosList } from "react-icons/io"
import { LuShoppingBasket } from "react-icons/lu"
import { MdHistory } from "react-icons/md"
import { NavLink } from "react-router-dom"

const AdminSidebar = () => {

      return (
            <div className="hidden mt-2 lg:flex flex-col justify-between h-full ">
                  <nav className="relative bg-green-50/50 shadow-lg rounded-lg lg:flex flex-col gap-2 md:-mt-10 lg:mt-0">
                        <div className="hidden md:flex md:justify-between max-w-7xl items-center gap-2 px-6 py-4 text-shadow-lg font-bold">
                              <div className="hidden lg:flex items-center gap-3">
                                    <LuShoppingBasket className="text-blue-900 text-2xl" />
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
                                                      ? "text-green-900 bg-gray-100"
                                                      : "text-gray-600 hover:text-green-600 hover:bg-gray-100"
                                                }`
                                          }
                                    >
                                          {/* <IoIosList size={20} /> */}
                                          <BsCalendarDate />
                                          Próximas compras
                                    </NavLink>
                              </li>

                              <li>
                                    <NavLink
                                          to="/proximas-compras"
                                          className={({ isActive }) =>
                                                `flex items-center gap-3 rounded-lg p-3 transition-colors ${isActive
                                                      ? "text-green-900 bg-gray-100"
                                                      : "text-gray-600 hover:text-green-600 hover:bg-gray-100"
                                                }`
                                          }
                                    >
                                          {/* <BiCategory size={20} /> */}
                                          <GiHouse size={20} />
                                          Mis compras
                                    </NavLink>
                              </li>

                              <li>
                                    <NavLink
                                          to="/resumen-compras"
                                          className={({ isActive }) =>
                                                `flex items-center gap-3 rounded-lg p-3 transition-colors ${isActive
                                                      ? "text-green-900 bg-gray-100"
                                                      : "text-gray-600 hover:text-green-600 hover:bg-gray-100"
                                                }`
                                          }
                                    >
                                          <MdHistory size={20} />
                                          Resumen de Compras
                                    </NavLink>
                              </li>
                        </ul>
                  </nav >
                  <div className="hidden bg-green-50/50 shadow-lg rounded-lg p-4 lg:flex flex-col items-center gap-2 text-center">
                        <img src="/bagBlue.png" alt="bag" className="w-20 h-20" />
                        <span className="text-gray-600 text-sm w-40 font-semibold">
                              Planifica, organiza y ahorra
                              <img src="/blueHeart.png" alt="heart" className="w-4 h-4 inline-block ml-1 shrink-0" />
                        </span>
                  </div>
            </div>


      )
}

export default AdminSidebar