import { useProducts } from "@/hooks/useProducts"
import DeleteModal from "./DeleteModal";
import ProductItems from "./ProductItems";
import { IoIosList } from "react-icons/io";
import UpdateModal from "./UpdateModal";

const ProductTable = () => {
      const { state, dispatch, productToDelete, setProductToDelete } = useProducts();
      const total = state.products.reduce((acc, product) => acc + product.price * product.quantity, 0);

      const handleCancelDelete = () => {
            setProductToDelete(null);
      };

      const handleConfirmDelete = () => {
            if (!productToDelete) return;

            dispatch({
                  type: "delete-product",
                  payload: productToDelete.id,
            });

            setProductToDelete(null);
      };

      return (
            <div className="h-full bg-gray-100 p-3 sm:p-5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                        <IoIosList size={28} className="text-blue-900" />
                        <h2 className="text-xl font-bold text-shadow-lg">Mi lista de próximas compras</h2>
                  </div>

                  <div className="w-full overflow-x-auto rounded-lg shadow">
                        <table className="w-full min-w-150">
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
                                          <th className="w-32 p-3 text-xs md:text-sm font-semibold tracking-wide text-center">
                                                Acciones
                                          </th>
                                          <th className="w-32 p-3 text-xs md:text-sm font-semibold tracking-wide text-center">
                                                SubTotal
                                          </th>
                                    </tr>
                              </thead>

                              <tbody className="divide-y divide-gray-100">
                                    {state.products.map((product) => (
                                          <ProductItems
                                                key={product.id}
                                                product={product}
                                                setProductToDelete={setProductToDelete}
                                          />
                                    ))}
                              </tbody>
                              <tfoot className="border-2 border-gray-200">
                                    {/* Row for Desktop (colSpan 5) */}
                                    <tr className="border-t-2 border-gray-300 hidden md:table-row bg-blue-900 text-white">
                                          <td colSpan={5} className="p-2 text-right font-black ">
                                                Total:
                                          </td>
                                          <td className="p-2 px-4 text-right font-bold text-lg">
                                                {total.toFixed(2)} {state.products[0].currency}
                                          </td>
                                    </tr>
                              </tfoot>
                        </table>
                        {/* Fixed total on mobile only */}
                        <div className="fixed bottom-0 left-0 right-0 z-40 bg-blue-900 text-white p-4 shadow-2xl md:hidden">
                              <div className="flex items-center justify-between max-w-3xl mx-auto">
                                    <span className="font-bold text-base">
                                          Total de compras
                                    </span>

                                    <span className="font-extrabold text-xl">
                                          {total.toFixed(2)} {state.products[0].currency}
                                    </span>
                              </div>
                        </div>
                        {productToDelete && (
                              <DeleteModal
                                    productName={productToDelete.name}
                                    onCancel={handleCancelDelete}
                                    onConfirm={handleConfirmDelete}
                              />
                        )}

                  </div>
                  <main className="max-w-3xl mx-auto py-10">
                        <UpdateModal />
                  </main>
            </div>
      )
}

export default ProductTable
