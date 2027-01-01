import React, { createContext, useEffect, useReducer, useState, type Dispatch } from "react";
import { productsReducer, initialState, type ProductActions, type ProductState } from "@/reducers/products-reducers";
import type { Currency, Products } from "@/types";


type ProductsContextProps = {
      state: ProductState,
      dispatch: Dispatch<ProductActions>,
      currency: Currency,
      setCurrency: React.Dispatch<React.SetStateAction<Currency>>,
      totalQuantity: number,
      productToDelete: Products | null,
      setProductToDelete: React.Dispatch<React.SetStateAction<Products | null>>,
      isValidProduct: boolean
};

type ProductsProviderProps = {
      children: React.ReactNode
};

export const ProductsContext = createContext<ProductsContextProps>(null!);

export const ProductsProvider = ({ children }: ProductsProviderProps) => {

      const [state, dispatch] = useReducer(productsReducer, initialState);
      const [productToDelete, setProductToDelete] = useState<Products | null>(null);
      const [currency, setCurrency] = useState<Currency>("--");
      const totalQuantity = state.products.reduce((total, product) => total + product.quantity, 0);
      const isValidProduct = state.products.length > 0;

      useEffect(() => {
            localStorage.setItem("product", JSON.stringify(state.products));
      }), [state.products]

      return (
            <ProductsContext.Provider value={{
                  state,
                  currency,
                  setCurrency,
                  dispatch,
                  totalQuantity,
                  productToDelete,
                  setProductToDelete,
                  isValidProduct
            }}>
                  {children}
            </ProductsContext.Provider>
      )
};