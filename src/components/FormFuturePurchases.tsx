import { useForm } from "react-hook-form";
import { LuShoppingBasket } from "react-icons/lu"
import { RiAddCircleFill, RiBox3Line } from "react-icons/ri"
import CurrencySelectorButton from "./CurrencySelectorButton";
import { useState } from "react";
import AddButton from "./AddButton";

type Purchase = {
      purchaseName: string,
      purchaseQuantity: number,
      purchasePrice: string
};

const FormFuturePurchases = () => {
      const [submitted, setSubmitted] = useState(false);
      const { register, handleSubmit, formState: { errors, isValid, isSubmitting }, reset } = useForm<Purchase>({
            mode: "onChange",
            defaultValues: {
                  purchaseName: "",
                  purchaseQuantity: 0,
                  purchasePrice: "",
            }
      });

      const onlyLettersRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

      const onSubmit = async (data: Purchase) => {
            console.log("Formulario enviado:", data);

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
                        className="flex items-center justify-center gap-5 p-3">

                        <div className="space-y-2">
                              <label htmlFor="purchaseName" className="block text-sm font-semibold text-gray-700">
                                    Nombre del Producto
                              </label>

                              {errors.purchaseName && (
                                    <p className="text-red-500 text-sm">
                                          {errors.purchaseName.message}
                                    </p>
                              )}

                              <div className="inline-flex items-center w-fit border border-green-300 rounded-md overflow-hidden focus-within:ring-2 
                              focus-within:ring-green-700">
                                    <div className="flex items-center justify-center bg-green-200/50 px-3 py-2 border-r border-green-300">
                                          <RiBox3Line
                                                size={22}
                                                className="text-green-700"
                                          />
                                    </div>

                                    <input
                                          type="text"
                                          id="purchaseName"
                                          placeholder="Ej. Aceite, Pasta, etc."
                                          className="w-47 px-3 py-2 bg-transparent outline-none text-gray-700 placeholder:text-gray-400"
                                          {...register("purchaseName", {
                                                required: "El Producto es Obligatorio",
                                                validate: {
                                                      notEmpty: (value) =>
                                                            value.trim() !== "" || "No puedes introducir solo espacios",
                                                      onlyLettersRegex: (value) =>
                                                            onlyLettersRegex.test(value.trim()) || "Solo se permiten letras",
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
                        </div>

                        <div className="space-y-2">
                              <label htmlFor="purchaseQuantity" className="block text-sm font-semibold text-gray-700">
                                    Cantidad
                              </label>

                              {errors.purchaseQuantity && (
                                    <p className="text-red-500 text-sm">
                                          {errors.purchaseQuantity.message}
                                    </p>
                              )}

                              <div className="flex items-center w-full border border-green-300 rounded-md overflow-hidden focus-within:ring-2 
                              focus-within:ring-green-700">
                                    <div className="flex items-center justify-center bg-green-200/50 px-3 py-2 border-r border-green-300">
                                          <LuShoppingBasket
                                                size={22}
                                                className="text-green-700"
                                          />
                                    </div>

                                    <input
                                          type="number"
                                          min={1}
                                          id="purchaseQuantity"
                                          placeholder="1"
                                          className="input-number"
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
                        </div>

                        <div className="space-y-2">
                              <label
                                    htmlFor="purchasePrice"
                                    className="block text-sm font-semibold text-gray-700"
                              >
                                    Precio Estimado                               </label>

                              {errors.purchasePrice && (
                                    <p className="text-red-500 text-sm">
                                          {errors.purchasePrice.message}
                                    </p>
                              )}

                              <div className="flex items-center w-full border border-green-300 rounded-md overflow-visible focus-within:ring-2 focus-within:ring-green-700">

                                    {/* Currency selector */}
                                    <CurrencySelectorButton />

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
                        </div>
                        <div className="mt-6">
                              <AddButton
                                    isValid={isValid}
                                    isSubmitting={isSubmitting}
                                    submitted={submitted}
                              />
                        </div>
                  </form>
            </div>
      )
}

export default FormFuturePurchases