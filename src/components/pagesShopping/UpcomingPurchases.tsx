
const UpcomingPurchases = () => {
      return (
            <div className="w-full m-2 p-4 bg-green-200/50 rounded-md flex items-center justify-between">
                  <div className="flex flex-col">
                        <h2 className="text-2xl font-semibold text-green-600">Próximas Compras</h2>
                        <p className=" text-sm text-gray-600">
                              Organiza tus compras de forma fácil y rápida
                        </p>
                  </div>
                  <img src="/cartMorado.png" alt="Logo" className="w-50 h-30  bg-green-50/50" />
            </div>
      )
}

export default UpcomingPurchases