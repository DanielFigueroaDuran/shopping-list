import type { Products } from "@/types";
import { CiEdit } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";
import Counter from "./Counter"
import { useProducts } from "@/hooks/useProducts";

type ProductItemsProps = {
      product: Products;
      key: string;
      setProductToDelete: (product: Products | null) => void,
};

const ProductItems = ({ product, setProductToDelete }: ProductItemsProps) => {
      const { dispatch } = useProducts();

      return (
            <tr
                  key={product.id}
                  className="border-b border-gray-200"
            >
                  <td className="p-3 text-sm text-gray-700 text-center">
                        <span>agregar</span>
                  </td>

                  <td className="p-3 text-sm text-gray-700">
                        {product.name}
                  </td>

                  <td className="p-3 text-sm text-gray-700 text-center">
                        <span className="p-2">
                              {product.price.toFixed(2)} {product.currency}
                        </span>
                  </td>

                  <td className="p-3 text-sm text-gray-700 text-center">
                        <span className="">
                              <Counter
                                    quantity={product.quantity}
                                    onChange={(quantity) => dispatch({
                                          type: "update-quantity",
                                          payload: {
                                                id: product.id,
                                                quantity,
                                          },
                                    })
                                    }
                                    setProductToDelete={() => setProductToDelete(product)}
                              />
                        </span>
                  </td>

                  <td className="flex items-center gap-2 justify-center p-3 text-sm text-center cursor-pointer">
                        <span className="p-1 border border-blue-200 rounded-md bg-blue-200/50 hover:text-blue-600 transition-colors hover:border-blue-600">
                              <CiEdit
                                    className="w-5 h-5 text-blue-600 hover:text-blue-900 transition-colors"
                                    onClick={() => dispatch({ type: 'select-product-to-edit', payload: { id: product.id } })}
                              />
                        </span>
                        <span className="p-1 border border-red-200 rounded-md bg-red-100 hover:text-red-600 transition-colors hover:border-red-600">
                              <RiDeleteBin6Line
                                    className="w-5 h-5 text-red-500 hover:text-red-600 transition-colors"
                                    onClick={() => setProductToDelete(product)}
                              />
                        </span>
                  </td>

                  <td className="p-3 text-sm text-gray-700 text-center">
                        {(product.price * product.quantity).toFixed(2)} {product.currency}
                  </td>
            </tr>
      )
}

export default ProductItems