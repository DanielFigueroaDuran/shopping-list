import { TbCalendarWeekFilled } from "react-icons/tb";
import ProductTable from "../ProductTable";
import { useProducts } from "@/hooks/useProducts";
//import FormFuturePurchases from "../FormFuturePurchases";

const Purchases = () => {
      const { isValidProduct } = useProducts();

      return (
            <div className="w-full h-screen p-2 bg-green-200/50 border-2">
                  <div className=" px-6 py-2 rounded-md flex items-center justify-between">
                        <div className="flex items-center gap-10">
                              <div className="bg-blue-300/20 shadow-md rounded-lg p-3">
                                    <TbCalendarWeekFilled size={40} className="text-blue-900" />
                              </div>
                              <div className="flex flex-col">
                                    <h2 className="text-2xl font-bold text-green-600">Lista de Compras</h2>
                                    <p className="text-sm text-gray-600 font-semibold">
                                          Organiza tus compras de forma fácil y rápida
                                    </p>
                              </div>
                        </div>
                        <img src="/cartMorado.png" alt="Logo" className="w-50 h-30  bg-green-50/50" />
                  </div>

                  <div className={isValidProduct
                        ? "shadow-2xl rounded-sm mt-5"
                        : " text-center mt-5"
                  }>
                        {isValidProduct
                              ? <ProductTable />
                              : "No hay productos agregados"}
                  </div>
            </div>

      )
}

export default Purchases