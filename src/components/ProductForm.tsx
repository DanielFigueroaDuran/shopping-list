import { v4 as uuidv4 } from 'uuid';
import { useProducts } from "@/hooks/useProducts";
import { useState } from "react";
import { MdOutlineEuro } from "react-icons/md"
import { RiAddFill } from "react-icons/ri"
import DeleteModal from './DeleteModal';
import { useForm } from 'react-hook-form';
import ErrorMessage from './ErrorMessage';
import CurrencySelectorButton from './CurrencySelectorButton';
import AddButton from './AddButton';

type Product = {
      nameProduct: string,
      currency: string,
      price: string
}

const ProductForm = () => {
      const [submitted, setSubmitted] = useState(false);
      const [product, setProduct] = useState<Product>({
            nameProduct: "",
            currency: "",
            price: ""
      });
      const [showResetModal, setShowResetModal] = useState(false);
      const { state, dispatch } = useProducts();
      const { register, handleSubmit, formState: { errors, isValid, isSubmitting }, reset } = useForm<Product>({
            mode: "onChange",
            defaultValues: {
                  nameProduct: "",
                  price: ""
            }
      });

      // Expression that only allows letters (including accented characters and 'ñ') and spaces
      const onlyLettersRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

      const onSubmit = (data: Product) => {
            console.log(data);


            // dispatch({
            //       type: "add-product",
            //       payload: {
            //             id: uuidv4(),
            //             name: product.nameProduct.trim(),
            //             price: +(product.price),
            //             quantity: 1,
            //       },
            // });

            // Clear the fields after adding the product
            setSubmitted(true);
            reset();
      };

      return (
            <>
                  <div className="w-full mt-4 bg-white shadow-2xl p-4 rounded-sm">
                        <h2 className="text-shadow-lg font-bold">Agregar Articulos</h2>
                        <form
                              onSubmit={handleSubmit(onSubmit)}
                              className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-3 p-3 items-start"
                        >
                              <div className="md:col-span-4 min-w-0 flex flex-col">
                                    <label htmlFor="nameProduct" className="text-sm font-semibold">
                                          Articulo
                                    </label>
                                    <div className={`flex items-center w-full h-12 rounded-md border overflow-hidden
                                    ${errors.nameProduct
                                                ? "border-red-400 focus-within:ring-2 focus-within:ring-red-700"
                                                : "border-green-300 focus-within:ring-2 focus-within:ring-green-700"
                                          }
                                    `}>
                                          <div className="flex items-center justify-center bg-green-200/50 px-3 h-full border-r ">
                                                <RiAddFill
                                                      size={22}
                                                      className="text-green-700"
                                                />
                                          </div>
                                          <input
                                                id="nameProduct"
                                                type="text"
                                                placeholder="Agregar articulos"
                                                className="w-full min-w-0 px-3 py-2 bg-transparent outline-none
                                                      text-gray-700 placeholder:text-gray-400"
                                                {...register("nameProduct", {
                                                      required: "El artículo es obligatorio",
                                                      validate: {
                                                            notEmpty: (value) =>
                                                                  value.trim() !== "" || "No introducir solo espacios",
                                                            onlyLettersRegex: (value) =>
                                                                  onlyLettersRegex.test(value.trim()) || "Solo letras"
                                                      },
                                                      onChange: (event) => {
                                                            setSubmitted(false);
                                                            event.target.value.replace(
                                                                  /[^A-Za-zÁÉÍÓÚáéíóúÑñ\s]/g,
                                                                  ""
                                                            );
                                                      },
                                                })}
                                          />
                                    </div>
                                    <ErrorMessage message={errors.nameProduct?.message} />
                              </div>

                              <div className="md:col-span-4 min-w-0 flex flex-col">
                                    <label htmlFor="price" className="text-sm font-semibold">
                                          Precio:
                                    </label>

                                    <div className={`flex items-center w-full h-12 rounded-md border overflow-visible
                                    ${errors.price
                                                ? "border-red-400 focus-within:ring-2 focus-within:ring-red-700"
                                                : "border-green-300 focus-within:ring-2 focus-within:ring-green-700"
                                          }
                                    `}>
                                          {/* Currency selector */}
                                          <CurrencySelectorButton />

                                          {/* Price input */}
                                          <input type="number"
                                                id='price'
                                                step='0.01'
                                                placeholder='0.00'
                                                className='input-number placeholder:text-gray-400 no-spinner'
                                                {...register("price", {
                                                      required: "El precio es obligatorio",
                                                      validate: (value) =>
                                                            Number(value) > 0 || "Introduce un precio Válido mayor que 0",
                                                      onChange: () => setSubmitted(false)
                                                })}
                                          />
                                    </div>
                                    <ErrorMessage message={errors.price?.message} />
                              </div>
                              <div className="flex gap-4 justify-center lg:justify-start">
                                    {/* <button
                                          type="submit"
                                          disabled={!isValidProduct}
                                          className={`flex items-center gap-2 px-5 py-2 rounded-lg
                                    ${isValidProduct
                                                      ? "cursor-pointer text-white bg-green-500 hover:bg-green-700"
                                                      : "bg-green-200 text-slate-400 cursor-not-allowed opacity-40"}
                                          `}
                                    >
                                          <RiAddFill />
                                          Agregar
                                    </button> */}
                                    <AddButton
                                          isValid={isValid}
                                          isSubmitting={isSubmitting}
                                          submitted={submitted}
                                    />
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
                                          Limpiar Lista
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