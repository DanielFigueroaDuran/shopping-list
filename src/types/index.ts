export type Products = {
      id: string,
      name: string,
      price: number,
      quantity: number,
};

export type DraftProduct = Omit<Products, 'id'>;