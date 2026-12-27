export type Currency = "--" | "€" | "$";

export type Products = {
      id: string,
      name: string,
      currency: Currency,
      price: number,
      quantity: number,
};

// export type Product = {
//       nameProduct: string,
//       currency: Currency,
//       price: number
// }

// export type Purchase = {
//       purchaseName: string,
//       purchaseQuantity: number,
//       currency: Currency,
//       purchasePrice: string
// };

export type DraftProduct = Omit<Products, 'id'>;