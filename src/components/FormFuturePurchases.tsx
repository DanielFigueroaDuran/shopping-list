import { useState, useEffect, useRef } from "react"
import { LuShoppingBasket } from "react-icons/lu"
import { RiAddCircleFill, RiBox3Line } from "react-icons/ri"
import { ChevronDown, Check } from "lucide-react";

const FormFuturePurchases = () => {
      const [currency, setCurrency] = useState("EUR");
      const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
      const currencyRef = useRef<HTMLDivElement>(null);

      useEffect(() => {
            const handleClickOutside = (event: MouseEvent) => {
                  if (currencyRef.current && !currencyRef.current.contains(event.target as Node)) {
                        setIsCurrencyOpen(false);
                  };
            };
            document.addEventListener("mousedown", handleClickOutside);

            return () => {
                  document.removeEventListener("mousedown", handleClickOutside);
            };
      }), []

      const currencies = [
            { value: "EUR", label: "€" },
            { value: "USD", label: "$" },
      ];

      console.log(currency);

      return (
            <div className="w-full mt-5 px-4 bg-white-100/50 rounded-md shadow-lg">
                  <div className="flex items-center gap-4 ">
                        <RiAddCircleFill size={25} className="text-green-500" />
                        <h2 className="font-semibold text-lg">Agregar Producto</h2>
                  </div>

                  <form action="" className="flex gap-5 border-2 mt-5 border-gray-300">

                        <div className="space-y-2">
                              <label htmlFor="nextPurchaseName" className="block text-sm font-semibold text-gray-700">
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
                                          id="nextPurchaseName"
                                          placeholder="Ej. Aceite, Pasta, etc."
                                          className="w-47 px-3 py-2 bg-transparent outline-none text-grray-700 placeholder:text-gray-400"
                                    />
                              </div>
                        </div>

                        <div className="space-y-2">
                              <label htmlFor="nextPurchaseQuantity" className="block text-sm font-semibold text-gray-700">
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
                                          id="nextPurchaseQuantity"
                                          placeholder="1"
                                          className="input-number"
                                    />
                              </div>
                        </div>

                        <div className="space-y-2">
                              <label
                                    htmlFor="nextPurchasePrice"
                                    className="block text-sm font-semibold text-gray-700"
                              >
                                    Precio estimado (opcional)
                              </label>

                              <div className="flex items-center w-full border  border-green-300 rounded-md overflow-visible focus-within:ring-2 focus-within:ring-green-700">

                                    {/* Currency selector */}
                                    <div
                                          ref={currencyRef}
                                          className="relative flex items-center justify-center bg-green-200/50 border-r border-green-300 
                                          rounded-l-md"
                                    >

                                          <button
                                                type="button"
                                                onClick={() => setIsCurrencyOpen((prev) => !prev)}
                                                className="flex items-center gap-1 px-3 py-2 text-green-700 font-semibold
                                                outline-none focus:outline-none"
                                          >
                                                {currency === "EUR" ? "€" : "$"}
                                                <ChevronDown size={16} />
                                          </button>

                                          {/* Options */}
                                          {isCurrencyOpen && (
                                                <div className="absolute top-full left-0 z-100 min-w-13.75 bg-white border border-green-300 
                                                rounded-xs rounded-b-md shadow-md overflow-hidden"
                                                >
                                                      {currencies.map((item) => (
                                                            <button
                                                                  key={item.value}
                                                                  type="button"
                                                                  onClick={() => {
                                                                        setCurrency(item.value);
                                                                        setIsCurrencyOpen(false);
                                                                  }}
                                                                  className={`w-full flex items-center justify-center gap-1 px-3 py-2 
                                                                        font-semibold transition-colors
                                                                        ${currency === item.value
                                                                              ? "bg-green-700 text-white"
                                                                              : "bg-green-200/50 text-green-700 hover:bg-green-200"
                                                                        }`}
                                                            >
                                                                  {item.label}

                                                                  {currency === item.value && (
                                                                        <Check size={14} />
                                                                  )}
                                                            </button>
                                                      ))}
                                                </div>
                                          )}
                                    </div>

                                    {/* Price input */}
                                    <input
                                          type="number"
                                          min={0}
                                          step="0.01"
                                          id="nextPurchasePrice"
                                          placeholder="0.00"
                                          className="input-number placeholder:text-gray-400 no-spinner"
                                    />
                              </div>
                        </div>
                  </form>
            </div>
      )
}

export default FormFuturePurchases