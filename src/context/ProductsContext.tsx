import React, { createContext, useEffect, useReducer, useState, type Dispatch } from "react";
import { productsReducer, initialState, type ProductActions, type ProductState } from "@/reducers/products-reducers";
import type { Products } from "@/types";

type ProductsContextProps = {
      state: ProductState,
      dispatch: Dispatch<ProductActions>,
      totalQuantity: number,
      productToDelete: Products | null,
      setProductToDelete: React.Dispatch<React.SetStateAction<Products | null>>,
};

type ProductsProviderProps = {
      children: React.ReactNode
};

export const ProductsContext = createContext<ProductsContextProps>(null!);

export const ProductsProvider = ({ children }: ProductsProviderProps) => {

      const [state, dispatch] = useReducer(productsReducer, initialState);
      const [productToDelete, setProductToDelete] = useState<Products | null>(null);
      const totalQuantity = state.products.reduce((total, product) => total + product.quantity, 0);

      useEffect(() => {
            localStorage.setItem("product", JSON.stringify(state.products));
      }), [state.products]

      return (
            <ProductsContext.Provider value={{
                  state,
                  dispatch,
                  totalQuantity,
                  productToDelete,
                  setProductToDelete
            }}>
                  {children}
            </ProductsContext.Provider>
      )
};