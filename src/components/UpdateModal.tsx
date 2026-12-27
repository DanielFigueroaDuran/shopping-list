import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import { RiBox3Line } from "react-icons/ri"
import CurrencySelectorButton from "./CurrencySelectorButton";
import { useForm } from "react-hook-form";
import type { DraftProduct } from "@/types";
import ErrorMessage from "./ErrorMessage";
import { LuShoppingBasket } from "react-icons/lu";
import { onlyLettersRegex, validateProduct } from "@/utlis/productValidations";
import { useProducts } from "@/hooks/useProducts";
import AddButton from "./AddButton";

type UpdateModal = {
      setIsUpdateProduct: Dispatch<SetStateAction<boolean>>;
};

const UpdateModal = () => {
      const [submitted, setSubmitted] = useState<boolean>(false);
      const [formError, setFormError] = useState("");
      const { state, dispatch } = useProducts();
      const { register, handleSubmit, formState: { errors, isValid, isSubmitting }, reset, getValues, setValue, watch } = useForm<DraftProduct>({
            mode: "onChange",
            defaultValues: {
                  name: "",
                  quantity: 0,
                  currency: "--",
                  price: 0,
            }
      });

      const productToEdit = state.products.find((product) => product.id === state.editingId);

      const selectedCurrency = watch("currency");

      useEffect(() => {
            if (!productToEdit) return;
            reset({
                  name: productToEdit.name,
                  quantity: productToEdit.quantity,
                  currency: productToEdit.currency,
                  price: +(productToEdit.price),
            })
      }, [productToEdit, reset]);

      const currencyIsInvalid = state.products.some(
            (product) =>
                  product.id !== productToEdit?.id &&
                  product.currency !== selectedCurrency
      );

      const onSubmit = (data: DraftProduct) => {
            console.log(data);
            if (!productToEdit) return;
            const validation = validateProduct(data, state.products, productToEdit.id);

            if (!validation.isValid) {
                  setFormError(validation.error);
                  return
            };
            dispatch({
                  type: 'update-product',
                  payload: {
                        id: productToEdit.id,
                        product: data,
                  }
            });
            setFormError("");
            setSubmitted(true);
            reset();
      };

      if (!state.modal || !productToEdit) return null;

      return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                  <div className="w-full lg:w-3/4 mt-4 bg-white shadow-2xl p-4 rounded-sm">
                        <h2 className="text-shadow-lg font-bold text-center text-2xl">Actualizar artículos</h2>
                        <form
                              onSubmit={handleSubmit(onSubmit)}
                        >
                              <div className="grid grid-cols-1 md:grid-cols-10 gap-3 p-3">
                                    <div className="md:col-span-4 min-w-0 flex flex-col">
                                          <label htmlFor="purchaseName" className="block text-sm font-semibold text-gray-700 mb-2">
                                                Nombre del Producto
                                          </label>
                                          <div className={`flex items-center w-full h-12 rounded-md border overflow-hidden
                                    ${errors.name
                                                      ? "border-red-400 focus-within:ring-2 focus-within:ring-red-700"
                                                      : "border-green-300 focus-within:ring-2 focus-within:ring-green-700"
                                                }
                                    `}>
                                                <div className="flex items-center justify-center bg-green-200/50 px-3 h-full border-r ">
                                                      <RiBox3Line
                                                            size={22}
                                                            className="text-green-700"
                                                      />
                                                </div>
                                                <input
                                                      type="text"
                                                      id="purchaseName"
                                                      placeholder="Ej. Aceite, Pasta, etc."
                                                      className="w-full min-w-0 px-3 py-2 bg-transparent outline-none
                                                      text-gray-700 placeholder:text-gray-400"
                                                      {...register("name", {
                                                            required: "El Producto es Obligatorio",
                                                            validate: {
                                                                  notEmpty: (value) =>
                                                                        value.trim() !== "" || "No introducir solo espacios",
                                                                  onlyLettersRegex: (value) =>
                                                                        onlyLettersRegex.test(value.trim()) || "Solo letras",
                                                            },
                                                            onChange: (event) => {
                                                                  setSubmitted(false);
                                                                  event.target.value = event.target.value.replace(
                                                                        /[^A-Za-zÁÉÍÓÚáéíóúÑñ\s]/g,
                                                                        ""
                                                                  );
                                                            },
                                                      })}
                                                />
                                          </div>
                                          <ErrorMessage message={errors.name?.message} />
                                    </div>
                                    <div className="md:col-span-2 min-w-0 flex flex-col">
                                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Cantidad
                                          </label>
                                          <div className={`flex items-center h-12 rounded-md border overflow-hidden
                                    ${errors.quantity
                                                      ? "border-green-200 focus-within:ring-2 focus-within:ring-red-700"
                                                      : "border-green-200 focus-within:ring-2 focus-within:ring-green-700"
                                                }
                                    `}>
                                                <div className="flex items-center justify-center bg-green-200/50 px-3 h-full border-r border-green-200">
                                                      <LuShoppingBasket size={22} className="text-green-700" />
                                                </div>
                                                <div className="relative w-full h-full">
                                                      <input
                                                            type="number"
                                                            min={1}
                                                            id="purchaseQuantity"
                                                            placeholder="1"
                                                            className="w-full p-3 pr-7 outline-none bg-transparent text-left text-gray-700 border-gray-300 rounded-md appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                                            {...register("quantity", {
                                                                  required: "Cantidad Obligatoria",
                                                                  valueAsNumber: true,
                                                                  validate: (value) =>
                                                                        Number.isInteger(value) && value > 0 ||
                                                                        "Introduce una Cantidad debe ser mayor que 0",
                                                            })}
                                                      />
                                                      <div className="absolute right-0 top-0 bottom-0 w-5 flex flex-col border-l border-green-200">
                                                            <button
                                                                  type="button"
                                                                  className="flex-1 flex items-center justify-center hover:bg-green-200/50"
                                                                  onClick={() => {
                                                                        const current = Number(getValues("quantity")) || 1;
                                                                        setValue("quantity", current + 1, {
                                                                              shouldValidate: true,
                                                                              shouldDirty: true,
                                                                        });

                                                                  }}
                                                            >
                                                                  <TiArrowSortedUp size={15} className="text-green-700" />
                                                            </button>
                                                            <button
                                                                  type="button"
                                                                  className="flex-1 flex items-center justify-center text-[9px] hover:bg-green-200/50"
                                                                  onClick={() => {
                                                                        const current = Number(getValues("quantity")) || 1;
                                                                        setValue("quantity", Math.max(1, current - 1), {
                                                                              shouldValidate: true,
                                                                              shouldDirty: true,
                                                                        });

                                                                  }}
                                                            >
                                                                  <TiArrowSortedDown size={15} className="text-green-700" />
                                                            </button>
                                                      </div>
                                                </div>
                                          </div>
                                          <ErrorMessage message={errors.quantity?.message} />
                                    </div>
                                    <div className="md:col-span-4 min-w-0 flex flex-col">
                                          <label
                                                htmlFor="purchasePrice"
                                                className="block text-sm font-semibold text-gray-700 mb-2"
                                          >
                                                Precio
                                          </label>

                                          <div className={`flex items-center h-12 w-full rounded-md overflow-visible border
                                     ${errors.price
                                                      ? "border-red-400 focus-within:ring-2 focus-within:ring-red-200"
                                                      : "border-green-300 focus-within:ring-2 focus-within:ring-green-700"
                                                }`}>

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

                                                {/* Price input */}

                                                <input
                                                      type="number"
                                                      id="purchasePrice"
                                                      step="0.01"
                                                      placeholder="0.00"
                                                      className="input-number placeholder:text-gray-400 no-spinner"
                                                      {...register("price", {
                                                            required: "El precio es obligatorio",
                                                            valueAsNumber: true,
                                                            validate: (value) =>
                                                                  Number(value) > 0 ||
                                                                  "Introduce un precio Válido mayor que 0",
                                                            onChange: () => setSubmitted(false)
                                                      })}
                                                />
                                          </div>
                                          <ErrorMessage message={errors.price?.message} />
                                    </div>

                              </div>
                              <div className="flex justify-center gap-3">
                                    <button
                                          type="button"
                                          onClick={() => dispatch({ type: 'close-modal' })}
                                          className="rounded-lg border border-green-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
                                    >
                                          Cancelar
                                    </button>
                                    <AddButton
                                          isValid={isValid && !currencyIsInvalid}
                                          isSubmitting={isSubmitting}
                                          submitted={submitted}
                                          text="Actualizar"
                                    />

                              </div>
                        </form >


                  </div>
            </div>
      )
}

export default UpdateModal