import { useProducts } from "@/hooks/useProducts"
import { BsCart3 } from "react-icons/bs"

const CartProducts = () => {
      const { totalQuantity } = useProducts();
      return (
            <div className="flex justify-between items-center p-4 w-full text-shadow-lg font-bold ">
                  <h2 className="hidden lg:block">Lista de Compras</h2>
                  <div className=" relative">
                        <BsCart3 size={25} />
                        <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                              {totalQuantity}
                        </span>
                  </div>
            </div>
      )
}

export default CartProducts