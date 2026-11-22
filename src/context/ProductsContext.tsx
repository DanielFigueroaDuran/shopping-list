import React, { createContext, useEffect, useReducer, type Dispatch } from "react";
import { productsReducer, initialState, type ProductActions, type ProductState } from "@/reducers/products-reducers";

type ProductsContextProps = {
      state: ProductState,
      dispatch: Dispatch<ProductActions>,
      totalQuantity: number
};

type ProductsProviderProps = {
      children: React.ReactNode
};

export const ProductsContext = createContext<ProductsContextProps>(null!);

export const ProductsProvider = ({ children }: ProductsProviderProps) => {

      const [state, dispatch] = useReducer(productsReducer, initialState);
      const totalQuantity = state.products.reduce((total, product) => total + product.quantity, 0);

      useEffect(() => {
            localStorage.setItem("product", JSON.stringify(state.products));
      }), [state.products]

      return (
            <ProductsContext.Provider value={{ state, dispatch, totalQuantity }}>
                  {children}
            </ProductsContext.Provider>
      )
};