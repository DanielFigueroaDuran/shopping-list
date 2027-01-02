import { useState } from "react";
import { useForm } from 'react-hook-form';
import { v4 as uuidv4 } from 'uuid';
import { RiAddFill } from "react-icons/ri"
import { useProducts } from "@/hooks/useProducts";
import DeleteModal from './DeleteModal';
import ErrorMessage from './ErrorMessage';
import CurrencySelectorButton from './CurrencySelectorButton';
import AddButton from './AddButton';
import ResetButton from './ResetButton';
import type { Products } from "@/types";
import { validateProduct } from "@/utlis/productValidations";

const ProductForm = () => {
      const [submitted, setSubmitted] = useState(false);
      const [showResetModal, setShowResetModal] = useState(false);
      const { state, dispatch } = useProducts();
      const [formError, setFormError] = useState("");
      const { register, handleSubmit,
            formState: { errors, isValid, isSubmitting },
            reset, setValue, watch } = useForm<Products>({
                  mode: "onChange",
                  defaultValues: {
                        name: "",
                        price: 0,
                        currency: "--"
                  }
            });
      const selectedCurrency = watch("currency");
      // Expression that only allows letters (including accented characters and 'ñ') and spaces
      const onlyLettersRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;



      const onSubmit = (data: Products) => {
            const validation = validateProduct(data, state.products);

            if (!validation.isValid) {
                  setFormError(validation.error);
                  return
            };

            dispatch({
                  type: "add-product",
                  payload: {
                        id: uuidv4(),
                        name: data.name.trim(),
                        price: +(data.price),
                        currency: data.currency,
                        quantity: 1,
                  },
            });

            // Clear the fields after adding the product
            setFormError("");
            setSubmitted(true);
            reset();
      };

      return (
            <>
                  <div className="w-full mt-4 bg-white shadow-2xl p-4 rounded-sm">
                        <h2 className="text-shadow-lg font-bold">Agregar Articulos</h2>
                        <form
                              onSubmit={handleSubmit(onSubmit)}
                        >
                              <span className="hidden md:flex gap-30 ">
                                    <ErrorMessage message={errors.name?.message} />
                                    <ErrorMessage message={errors.currency?.message} />
                                    <ErrorMessage message={errors.price?.message} />
                                    <ErrorMessage message={formError} />
                              </span>
                              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3 items-center">

                                    <div className="md:col-span-4 min-w-0 flex flex-col">
                                          <label htmlFor="nameProduct" className="text-sm font-semibold">
                                                Articulo
                                          </label>
                                          <div className={`flex items-center min-w-0 h-12 rounded-md border overflow-hidden
                                    ${errors.name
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
                                                      {...register("name", {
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
                                          <div className="lg:hidden">
                                                <ErrorMessage message={errors.name?.message} />
                                          </div>
                                    </div>

                                    <div className="md:col-span-4 min-w-0 flex flex-col">
                                          <label htmlFor="price" className="text-sm font-semibold">
                                                Precio:
                                          </label>

                                          <div className={`flex items-center min-w-0 h-12 rounded-md border overflow-visible
                                    ${errors.price || errors.currency
                                                      ? "border-red-400 focus-within:ring-2 focus-within:ring-red-700"
                                                      : "border-green-300 focus-within:ring-2 focus-within:ring-green-700"
                                                }
                                    `}>
                                                {/* Currency selector */}
                                                <CurrencySelectorButton
                                                      currency={selectedCurrency}
                                                      onCurrencyChange={(value) => {
                                                            setValue("currency", value, {
                                                                  shouldValidate: true,
                                                                  shouldDirty: true
                                                            });
                                                            setSubmitted(false);
                                                      }}
                                                />
                                                {/* Price currency */}
                                                <input
                                                      type="hidden"
                                                      {...register("currency", {
                                                            validate: (value) =>
                                                                  value !== "--" || "Selecciona una moneda"
                                                      })}
                                                />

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
                                                      onFocus={(event) => {
                                                            if (+(event.target.value) === 0) {
                                                                  event.target.value = "";
                                                            };
                                                      }}
                                                />
                                          </div>
                                          <span className="lg:hidden">
                                                <ErrorMessage message={errors.currency?.message} />
                                                <ErrorMessage message={errors.price?.message} />
                                                <ErrorMessage message={formError} />
                                          </span>
                                    </div>
                                    <div className="justify-center md:col-span-4 min-w-0 flex gap-4 mt-5 ">
                                          <AddButton
                                                isValid={isValid}
                                                isSubmitting={isSubmitting}
                                                submitted={submitted}
                                                text="Agregar"
                                          />

                                          <ResetButton
                                                setShowResetModal={setShowResetModal}
                                          />
                                    </div>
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
                                          setShowResetModal(false);
                                          reset();
                                          setFormError("");
                                    }}
                              />
                        )}

                  </div>
            </>
      )
}

export default ProductForm