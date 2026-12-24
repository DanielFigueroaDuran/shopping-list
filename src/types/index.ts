export type Currency = "--" | "€" | "$";

export type Products = {
      id: string,
      name: string,
      currency: Currency,
      price: number,
      quantity: number,
};

export type Product = {
      nameProduct: string,
      currency: Currency,
      price: string
}

export type DraftProduct = Omit<Products, 'id'>;