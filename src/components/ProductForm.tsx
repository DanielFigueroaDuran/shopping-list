import { v4 as uuidv4 } from 'uuid';
import { useProducts } from "@/hooks/useProducts";
import { useState, type SubmitEvent } from "react";
import { MdOutlineEuro } from "react-icons/md"
import { RiAddFill } from "react-icons/ri"
import DeleteModal from './DeleteModal';
import type { Products } from '@/types';

const ProductForm = () => {
      const [nameProduct, setNameProduct] = useState("");
      const [resetApp, setResetApp] = useState<Products | null>(null);
      const [showResetModal, setShowResetModal] = useState(false);
      const [price, setPrice] = useState("");
      const { state, dispatch } = useProducts();

      const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
            event.preventDefault();

            if (!isValidProduct) {
                  return;
            }

            dispatch({
                  type: "add-product",
                  payload: {
                        id: uuidv4(),
                        name: nameProduct.trim(),
                        price: +(price),
                        quantity: 1,
                  },
            });

            // Clear the fields after adding the product
            setNameProduct("");
            setPrice("");

      };

      // Expression that only allows letters (including accented characters and 'ñ') and spaces
      const onlyLettersRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

      const isValidProduct =
            nameProduct.trim() !== "" &&
            onlyLettersRegex.test(nameProduct) &&
            price.trim() !== "" &&
            Number.isFinite(Number(price)) &&
            Number(price) > 0;

      const handleResetApp = () => {

      };

      const handleCancelDelete = () => {
            setResetApp(null);
      };

      const handleConfirmDelete = () => {
            if (!resetApp) return;

            dispatch({
                  type: "reset-app"
            });

            setResetApp(null);
      };

      return (
            <>
                  <div className="w-full shadow-2xl p-4 rounded-sm">
                        <h2 className="text-shadow-lg font-bold">Agregar Articulos</h2>
                        <form
                              onSubmit={handleSubmit}
                              className="grid lg:grid-cols-2 gap-6 mt-4"
                        >
                              <div className="">
                                    <label htmlFor="product" className="text-sm font-semibold">
                                          Articulo
                                    </label>
                                    <div className="flex items-center gap-2 border bg-gray-100 border-gray-200 rounded-lg px-3 py-2 w-full">
                                          <RiAddFill className="text-green-600" />
                                          <input
                                                id="product"
                                                type="text"
                                                placeholder="Agregar articulos"
                                                className="outline-none w-full"
                                                value={nameProduct}
                                                onChange={(event) => setNameProduct(event.target.value)}
                                          />
                                    </div>
                              </div>
                              <div className="">
                                    <label htmlFor="price" className="text-sm font-semibold">
                                          Precio:
                                    </label>
                                    <div className="flex items-center gap-2 border bg-gray-100 border-gray-200 rounded-lg px-3 py-2 w-full">
                                          <MdOutlineEuro className="text-green-600" />
                                          <input
                                                id="price"
                                                type="number"
                                                min="0.01"
                                                step="0.01"
                                                placeholder="Ej. 25.00"
                                                className="outline-none w-full no-spinner"
                                                value={price}
                                                onChange={(event) => setPrice(event.target.value)}
                                          />
                                    </div>
                              </div>
                              <div className="flex gap-4">
                                    <button
                                          type="submit"
                                          disabled={!isValidProduct}
                                          className={` px-5 py-2 rounded-lg
                                    ${isValidProduct
                                                      ? "cursor-pointer text-white bg-green-500 hover:bg-green-700"
                                                      : "bg-green-200 text-slate-400 cursor-not-allowed opacyty-40"}
                                          `}
                                    >
                                          Agregar
                                    </button>
                                    <button
                                          type='button'
                                          disabled={state.products.length === 0}
                                          className={`px-4 py-2 rounded-lg 
                                                ${(state.products.length > 0)
                                                      ? "cursor-pointer text-white bg-red-500 hover:bg-red-700"
                                                      : "bg-red-200 text-slate-400 cursor-not-allowed opacity-40"
                                                }
                                                `}
                                          onClick={() => setShowResetModal(true)}
                                    >
                                          Resetear App
                                    </button>
                              </div>
                        </form >
                        {showResetModal && (
                              <DeleteModal
                                    title="¿Resetear aplicación?"
                                    message="¿Estás seguro de que quieres eliminar todos los productos? Esta acción no se puede deshacer."
                                    confirmText="Sí, resetear"
                                    onCancel={() => setShowResetModal(false)}
                                    onConfirm={() => {
                                          dispatch({
                                                type: 'reset-app'
                                          });
                                          setShowResetModal(false)
                                    }}
                              />
                        )}

                  </div>
            </>
      )
}

export default ProductForm 