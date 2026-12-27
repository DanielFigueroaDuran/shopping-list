import { v4 as uuidv4 } from 'uuid';
import type { DraftProduct, Products } from "@/types";

export type ProductActions =
      {
            type: "add-product";
            payload: Products;
      } |
      {
            type: "show-modal";
      } |
      {
            type: "close-modal"
      } |
      {
            type: "delete-product";
            payload: string;
      } |
      {
            type: "update-quantity";
            payload: {
                  id: string;
                  quantity: number;
            };
      } |
      {
            type: 'reset-app'
      };

export type ProductState = {
      products: Products[];
      modal: boolean;
};

const initialProduct = (): Products[] => {
      const localStorageProduct = localStorage.getItem("product");

      return localStorageProduct
            ? JSON.parse(localStorageProduct)
            : [];
};

export const initialState: ProductState = {
      products: initialProduct(),
      modal: false
};

const createProduct = (draftProduct: DraftProduct): Products => {
      return {
            ...draftProduct,
            id: uuidv4()
      };
};

export const productsReducer = (
      state: ProductState = initialState,
      action: ProductActions) => {
      switch (action.type) {
            case "add-product":
                  const newProduct = createProduct(action.payload);
                  return {
                        ...state,
                        products: [...state.products, newProduct],
                  };
            case "show-modal":
                  return {
                        ...state,
                        modal: true
                  };
            case "close-modal":
                  return {
                        ...state,
                        modal: false
                  };
            case "delete-product":
                  return {
                        ...state,
                        products: state.products.filter(
                              (product) => product.id !== action.payload
                        ),
                  };
            case "update-quantity":
                  return {
                        ...state,
                        products: state.products.map((product) =>
                              product.id === action.payload.id
                                    ? { ...product, quantity: action.payload.quantity }
                                    : product
                        ),
                  };
            case 'reset-app': {
                  return {
                        ...state,
                        products: []
                  };
            };

            default:
                  return state;
      };
};