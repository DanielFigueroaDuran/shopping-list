import { useProducts } from "@/hooks/useProducts"
import { BsCart3 } from "react-icons/bs"
import HamburgerMenu from "./HamburgerMenu";

const CartProducts = () => {
      const { totalQuantity } = useProducts();
      return (
            <div className=" -mt-8 md:mt-2 lg:mt-0 flex bg-green-50/50 justify-between items-center w-full text-shadow-lg font-bold">
                  <div className="flex items-center gap-2 md:-mt-10 lg:mt-0">
                        <img src="/cartMorado.png" alt="Logo" className="w-50 h-30  bg-green-50/50" />
                        <div className="flex flex-col">
                              <h2 className=" text-2xl text-green-600">Lista de Compras</h2>
                              <p className=" text-sm text-gray-600">
                                    Organiza tus compras de forma fácil y rápida
                              </p>
                        </div>
                  </div>
                  <div className="flex mr-2 gap-5 p-2 justify-center items-center">
                        <div className="lg:hidden">
                              <HamburgerMenu />
                        </div>
                        <div className="absolute right-5 md:right-40 top-30 md:top-25 lg:static flex items-center gap-4 px-3 py-2 rounded-full shadow-lg bg-white">
                              <BsCart3 size={25} className="text-green-600" />
                              {totalQuantity}
                              <span className="text-sm text-gray-600">Productos</span>

                        </div>
                  </div>
            </div>
      )
}

export default CartProducts