import { useProducts } from "@/hooks/useProducts"
import DeleteModal from "./DeleteModal";
import ProductItems from "./ProductItems";
import { IoIosList } from "react-icons/io";
import UpdateModal from "./UpdateModal";

const ProductTable = () => {
      const { state, dispatch, productToDelete, setProductToDelete } = useProducts();
      const total = state.products.reduce((acc, product) => acc + product.price * product.quantity, 0);
      //const isValidProduct = state.products.length > 0;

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
                        <IoIosList size={26} />
                        <h2 className="text-xl font-bold text-shadow-lg">Próximas Compras</h2>
                  </div>

                  <div className="w-full overflow-x-auto rounded-lg shadow">
                        <table className="w-full mon-w-[600px]">
                              <thead className="bg-gray-50 border-b-2 border-gray-200">
                                    <tr>
                                          <th className="w-20 p-3 text-sm font-semibold tracking-wide text-left">
                                                Imagen
                                          </th>

                                          <th className="p-3 text-sm font-semibold tracking-wide text-left">
                                                Articulo
                                          </th>

                                          <th className="w-24 p-3 text-sm font-semibold tracking-wide text-center">
                                                Precio
                                          </th>

                                          <th className="w-24 p-3  text-sm font-semibold tracking-wide text-center">
                                                Cantidad
                                          </th>
                                          <th className="w-32 p-3 text-sm font-semibold tracking-wide text-center">
                                                Acciones
                                          </th>
                                          <th className="w-32 p-3 text-sm font-semibold tracking-wide text-center">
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
                                          // setIsUpdateProduct={setIsUpdateProduct}
                                          />
                                    ))}
                              </tbody>
                              <tfoot className="border-2 border-gray-200">
                                    {/* Row for Mobile (colSpan 3) */}
                                    <tr className=" border-t-2 border-gray-300 md:hidden">
                                          <td colSpan={3} className="p-4 text-center font-semibold text-gray-700">
                                                {total.toFixed(2)} {state.products[0].currency}
                                          </td>
                                    </tr>

                                    {/* Row for Desktop (colSpan 4) */}
                                    <tr className="border-t-2 border-gray-300 hidden md:table-row">
                                          <td colSpan={4} className="p-4 text-right font-semibold text-gray-700">
                                                Total:
                                          </td>
                                          <td className="p-4 text-right font-black text-lg">
                                                {total.toFixed(2)} {state.products[0].currency}

                                          </td>
                                    </tr>
                              </tfoot>
                        </table>
                        {productToDelete && (
                              <DeleteModal
                                    productName={productToDelete.name}
                                    onCancel={handleCancelDelete}
                                    onConfirm={handleConfirmDelete}
                              />
                        )}

                        <main className="max-w-3xl mx-auto py-10">
                              <UpdateModal />
                        </main>
                  </div>
            </div>
      )
}

export default ProductTable
