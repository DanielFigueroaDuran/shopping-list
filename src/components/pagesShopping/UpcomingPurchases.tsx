import { TbCalendarWeekFilled } from "react-icons/tb";
//import FormFuturePurchases from "../FormFuturePurchases";

const UpcomingPurchases = () => {
      return (
            <div className="w-full h-screen p-2 bg-green-200/50">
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

                  {/* <FormFuturePurchases /> */}
            </div>

      )
}

export default UpcomingPurchases