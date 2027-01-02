import { useProducts } from "@/hooks/useProducts";
import HamburgerMenu from "../HamburgerMenu";
import ShoppingList from "../ShoppingList";

const Purchases = () => {
      const { isValidProduct } = useProducts();

      return (
            <>
                  <div className="lg:mt-2 flex rounded-md justify-between items-center w-full 
             text-shadow-lg font-bold">
                        <div className="flex items-center gap-5 p-4">
                              <div className="bg-blue-300/20 shadow-md rounded-lg p-3">
                                    <img src="/cartMorado.png" alt="Logo" className="w-25 h-20 object-cover bg-green-50/50" />
                              </div>
                              <div className="flex-flex-col">
                                    <h2 className="text-2xl font-bold text-green-600">Lista de Compras</h2>
                                    <p className=" text-sm text-gray-600 text-center font-semibold">
                                          Organiza tus compras de forma fácil y rápida
                                    </p>
                              </div>
                        </div>
                        <div className="flex mr-2 gap-5 p-2 justify-center items-center">
                              <div className="lg:hidden">
                                    <HamburgerMenu />
                              </div>
                        </div>
                  </div>
                  <div className={isValidProduct
                        ? "shadow-2xl rounded-sm mt-5 p-2"
                        : " text-center mt-5 p-4"
                  }>
                        {isValidProduct
                              ? <ShoppingList />
                              : "No hay productos agregados"}
                  </div>
            </>
      )
}

export default Purchases