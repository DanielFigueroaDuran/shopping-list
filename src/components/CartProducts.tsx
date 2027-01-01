import { useProducts } from "@/hooks/useProducts"
import { BsCart3 } from "react-icons/bs"
import HamburgerMenu from "./HamburgerMenu";

const CartProducts = () => {
      const { totalQuantity } = useProducts();

      return (
            <div className="lg:mt-2 flex rounded-md justify-between items-center w-full 
             text-shadow-lg font-bold">
                  <div className="flex items-center gap-5 p-2">
                        <div className="bg-blue-300/20 shadow-md rounded-lg p-3">
                              <img src="/cartMorado.png" alt="Logo" className="w-25 h-20 object-cover bg-green-50/50" />
                        </div>
                        <div className="flex-flex-col">
                              <h2 className="text-2xl font-bold text-green-600">Próximas Compras</h2>
                              <p className=" text-sm text-gray-600 font-semibold">
                                    Agrega lo que planeas comprar el próximo mes
                              </p>
                        </div>
                  </div>
                  <div className="flex mr-2 gap-5 p-2 justify-center items-center">
                        <div className="lg:hidden">
                              <HamburgerMenu />
                        </div>
                        <div className="absolute right-5 md:right-40 top-30 md:top-25 lg:static flex items-center gap-4 px-3 py-2 rounded-full shadow-lg bg-white">
                              <BsCart3 size={25} className="text-blue-900" />
                              {totalQuantity}
                              <span className="text-sm text-gray-600">Productos</span>
                        </div>
                  </div>
            </div>
      )
}

export default CartProducts