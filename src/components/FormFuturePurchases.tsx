import { useState } from "react";
import { useForm } from "react-hook-form";
import { LuShoppingBasket } from "react-icons/lu"
import { RiAddCircleFill, RiBox3Line } from "react-icons/ri"
import CurrencySelectorButton from "./CurrencySelectorButton";
import AddButton from "./AddButton";
import ErrorMessage from "./ErrorMessage";
import type { Currency } from "@/types";


type Purchase = {
      purchaseName: string,
      purchaseQuantity: number,
      currency: Currency,
      purchasePrice: string
};

const FormFuturePurchases = () => {
      const [submitted, setSubmitted] = useState(false);
      const { register, handleSubmit, formState: { errors, isValid, isSubmitting }, reset, setValue, watch } = useForm<Purchase>({
            mode: "onChange",
            defaultValues: {
                  purchaseName: "",
                  purchaseQuantity: 0,
                  currency: "--",
                  purchasePrice: "",
            }
      });
      const [futurePurchases, setFuturePurchases] = useState<Purchase[]>([]);

      const selectedCurrency = watch("currency");
      const onlyLettersRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
      console.log(futurePurchases);

      const onSubmit = (data: Purchase) => {
            setFuturePurchases((prevPurchases) => [
                  ...prevPurchases,
                  data
            ]);

            setSubmitted(true);
            reset();
      };


      return (
            <div className="w-full mt-5 p-4 bg-white rounded-md shadow-lg">
                  <div className="flex items-center gap-4 ">
                        <RiAddCircleFill size={25} className="text-green-500" />
                        <h2 className="font-semibold text-lg">Agregar Producto</h2>
                  </div>

                  <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-3 p-3 items-start"
                  >
                        <div className="md:col-span-4 min-w-0 flex flex-col">
                              <label htmlFor="purchaseName" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Nombre del Producto
                              </label>
                              <div className={`flex items-center w-full h-12 rounded-md border overflow-hidden
                                    ${errors.purchaseName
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
                                          {...register("purchaseName", {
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
                              <ErrorMessage message={errors.purchaseName?.message} />
                        </div>
                        <div className="md:col-span-2 min-w-0 flex flex-col">
                              <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Cantidad
                              </label>
                              <div className={`flex items-center h-12 rounded-md border overflow-hidden
                                    ${errors.purchaseQuantity
                                          ? "border-green-200 focus-within:ring-2 focus-within:ring-red-700"
                                          : "border-green-200 focus-within:ring-2 focus-within:ring-green-700"
                                    }
                                    `}>
                                    <div className="flex items-center justify-center bg-green-200/50 px-3 h-full border-r border-purple-200">
                                          <LuShoppingBasket size={22} className="text-green-700" />
                                    </div>
                                    <input
                                          type="number"
                                          min={1}
                                          id="purchaseQuantity"
                                          placeholder="1"
                                          className=" w-full p-3 y-2 outline-none bg-transparent text-center input-number "
                                          {...register("purchaseQuantity", {
                                                required: "Cantidad Obligatoria",
                                                valueAsNumber: true,
                                                validate: (value) =>
                                                      Number.isInteger(value) && value > 0 ||
                                                      "Introduce una Cantidad debe ser mayor que 0",
                                                onChange: () => setSubmitted(false),
                                          })}
                                    />
                              </div>
                              <ErrorMessage message={errors.purchaseQuantity?.message} />
                        </div>
                        <div className="md:col-span-4 min-w-0 flex flex-col">
                              <label
                                    htmlFor="purchasePrice"
                                    className="block text-sm font-semibold text-gray-700 mb-2"
                              >
                                    Precio Estimado
                              </label>

                              <div className={`flex items-center h-12 w-full rounded-md overflow-visible border
                                     ${errors.purchasePrice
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
                                          {...register("purchasePrice", {
                                                required: "El precio es obligatorio",
                                                validate: (value) =>
                                                      Number(value) > 0 ||
                                                      "Introduce un precio Válido mayor que 0",
                                                onChange: () => setSubmitted(false),
                                          })}
                                    />
                              </div>
                              <ErrorMessage message={errors.purchasePrice?.message} />
                        </div>
                        <div className="mt-8">
                              <AddButton
                                    isValid={isValid}
                                    isSubmitting={isSubmitting}
                                    submitted={submitted}
                              />
                        </div>
                  </form >
            </div >
      )
}

export default FormFuturePurchases