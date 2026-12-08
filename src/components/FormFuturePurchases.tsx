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
      const [purchas, setPurchas] = useState<Purchase>({
            purchaseName: "",
            purchaseQuantity: 0,
            purchasePrice: ""
      });

      const onlyLettersRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

      const isValidProduct =
            purchas.purchaseName.trim() !== "" &&
            onlyLettersRegex.test(purchas.purchaseName) &&
            Number.isInteger(purchas.purchaseQuantity) &&
            purchas.purchaseQuantity > 0 &&
            purchas.purchasePrice.trim() !== "" &&
            Number.isFinite(Number(purchas.purchasePrice)) &&
            Number(purchas.purchasePrice) > 0;

      const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (!isValidProduct) {
                  return;
            };
            console.log(purchas);

            setPurchas({
                  purchaseName: "",
                  purchaseQuantity: 0,
                  purchasePrice: ""
            });
      };

      return (
            <div className="w-full mt-5 p-4 bg-white rounded-md shadow-lg">
                  <div className="flex items-center gap-4 ">
                        <RiAddCircleFill size={25} className="text-green-500" />
                        <h2 className="font-semibold text-lg">Agregar Producto</h2>
                  </div>

                  <form
                        onSubmit={handleSubmit}
                        className="flex items-center justify-center gap-5 p-3">

                        <div className="space-y-2">
                              <label htmlFor="purchaseName" className="block text-sm font-semibold text-gray-700">
                                    Nombre del Producto
                              </label>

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
                                          className="w-47 px-3 py-2 bg-transparent outline-none text-grray-700 placeholder:text-gray-400"
                                          value={purchas.purchaseName}
                                          onChange={(event) => setPurchas({ ...purchas, purchaseName: event.target.value })}
                                    />
                              </div>
                        </div>

                        <div className="space-y-2">
                              <label htmlFor="purchaseQuantity" className="block text-sm font-semibold text-gray-700">
                                    Cantidad
                              </label>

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
                                          value={purchas.purchaseQuantity}
                                          onChange={(event) => setPurchas({ ...purchas, purchaseQuantity: +(event.target.value) })}
                                    />
                              </div>
                        </div>

                        <div className="space-y-2">
                              <label
                                    htmlFor="purchasePrice"
                                    className="block text-sm font-semibold text-gray-700"
                              >
                                    Precio estimado (opcional)
                              </label>

                              <div className="flex items-center w-full border border-green-300 rounded-md overflow-visible focus-within:ring-2 focus-within:ring-green-700">

                                    {/* Currency selector */}
                                    <CurrencySelectorButton />

                                    {/* Price input */}
                                    <input
                                          type="number"
                                          min={0}
                                          step="0.01"
                                          id="purchasePrice"
                                          placeholder="0.00"
                                          className="input-number placeholder:text-gray-400 no-spinner"
                                          value={purchas.purchasePrice}
                                          onChange={(event) => { setPurchas({ ...purchas, purchasePrice: event.target.value }) }}
                                    />
                              </div>
                        </div>
                        <div className="mt-6">
                              <AddButton
                                    isValidProduct={isValidProduct}
                              />
                        </div>
                  </form>
            </div>
      )
}

export default FormFuturePurchases