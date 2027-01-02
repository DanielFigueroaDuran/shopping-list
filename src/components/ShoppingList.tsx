import { useProducts } from "@/hooks/useProducts";
import { PiShoppingCartSimpleFill } from "react-icons/pi";

const ShoppingList = () => {
      const { state, totalQuantity } = useProducts();
      const total = state.products.reduce((acc, product) => acc + product.price * product.quantity, 0);
      return (
            <div className="h-full bg-gray-100 rounded-lg p-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                              <PiShoppingCartSimpleFill size={35} className="text-blue-900 " />
                              <h2 className="text-sm lg:text-xl font-bold text-shadow-lg">Tus compras de este mes</h2>
                        </div>
                        <div className=" flex items-center gap-4 px-3 py-2 rounded-full shadow-lg bg-blue-100/10 ">
                              {totalQuantity}
                              <span className="text-sm text-gray-600">Productos</span>
                        </div>
                  </div>

                  <div className="w-full overflow-x-auto rounded-lg shadow">
                        <table className="w-full">
                              <thead className="bg-white border-b-2 border-gray-200">
                                    <tr className="text-xs md:text-sm font-semibold bg-blue-900 text-white">
                                          <th className="w-20 p-3 text-xs md:text-sm font-semibold tracking-wide text-left">
                                                Imagen
                                          </th>

                                          <th className="p-3 text-xs md:text-sm font-semibold tracking-wide text-left">
                                                Articulo
                                          </th>

                                          <th className="w-24 p-3 text-xs md:text-sm font-semibold tracking-wide text-center">
                                                Precio
                                          </th>

                                          <th className="w-24 p-3 text-xs md:text-sm font-semibold tracking-wide text-center">
                                                Cantidad
                                          </th>

                                          <th className="w-32 p-1 text-xs md:text-sm font-semibold tracking-wide text-center">
                                                SubTotal
                                          </th>
                                    </tr>
                              </thead>

                              <tbody className="divide-y divide-gray-100">
                                    {state.products.map((product) => (
                                          <tr
                                                key={product.id}
                                                className="border-b border-gray-200"
                                          >
                                                <td className="p-3 text-sm text-gray-700 text-center">
                                                      <span>agregar</span>
                                                </td>

                                                <td className="p-3 text-xs md:text-sm text-gray-700">
                                                      {product.name}
                                                </td>

                                                <td className="p-3 text-xs md:text-sm text-gray-700 text-center">
                                                      {product.price.toFixed(2)} {product.currency}
                                                </td>
                                                <td className="p-3 text-xs md:text-sm text-gray-700 text-center">
                                                      {product.quantity}
                                                </td>
                                                <td className="p-3 text-xs md:text-sm text-gray-700 text-center">
                                                      {(product.price * product.quantity).toFixed(2)} {product.currency}
                                                </td>
                                          </tr>


                                    ))}
                              </tbody>
                              <tfoot className="border-2 border-gray-200">
                                    {/* Row for Desktop (colSpan 5) */}
                                    <tr className="border-t-2 border-gray-300 md:table-row bg-blue-900 text-white">
                                          <td colSpan={4} className="p-2 text-right text-lg">
                                                Total:
                                          </td>
                                          <td className="p-2 px-1 font-bold text-lg text-right">
                                                {total.toFixed(2)} {state.products[0].currency}
                                          </td>
                                    </tr>
                                    {/* Row for Desktop (colSpan 5) */}
                                    {/* <tr className="border-t-2 border-gray-300 hidden md:table-row bg-blue-900 text-white">
                                          <td colSpan={4} className="p-2 text-right font-black ">
                                                Total:
                                          </td>
                                          <td className="p-2 px-4 text-right font-bold text-lg">
                                                {total.toFixed(2)} {state.products[0].currency}
                                          </td>
                                    </tr> */}
                              </tfoot>
                        </table>
                  </div>

            </div>
      )
}

export default ShoppingList