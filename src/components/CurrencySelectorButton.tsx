import type { Currency } from "@/context/ProductsContext";
import { useProducts } from "@/hooks/useProducts";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type CurrencySelectorButtonProps = {
      currency: Currency,
      onCurrencyChange: (value: Currency) => void
}

const CurrencySelectorButton = ({ currency, onCurrencyChange }: CurrencySelectorButtonProps) => {
      //const { currency, setCurrency } = useProducts();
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
      }, [])

      const currencies: { value: Currency; label: string }[] = [
            { value: "--", label: "--" },
            { value: "EUR", label: "€" },
            { value: "USD", label: "$" }
      ];

      return (
            <div
                  ref={currencyRef}
                  className="relative flex items-center justify-center bg-green-200/50 border-r border-green-300 
                                          rounded-l-md"
            >
                  <button
                        type="button"
                        onClick={() => setIsCurrencyOpen((prev) => !prev)}
                        className="flex items-center gap-1 px-3 py-3 text-green-700 font-semibold
                                                outline-none focus:outline-none"
                  >
                        {currency === "--" ? "--" : currency === "EUR" ? "€" : "$"}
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
                                                onCurrencyChange(item.value);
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
                  )
                  }
            </div >
      )
}

export default CurrencySelectorButton