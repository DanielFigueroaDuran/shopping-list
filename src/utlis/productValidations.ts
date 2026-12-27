import type { DraftProduct, Products } from "@/types";

type ValidationResult = {
      isValid: boolean,
      error: string
};

export const validateProduct = (data: DraftProduct, products: Products[], editingId?: string): ValidationResult => {
      // Excluir el producto que estamos editando
      const otherProducts = products.filter(
            (product) => product.id !== editingId
      );
      // Validate currency
      if (otherProducts.length > 0 &&
            otherProducts[0].currency !== data.currency) {
            return {
                  isValid: false,
                  error: `Utilizas ${otherProducts[0].currency}. No puedes agregar otra moneda.`
            };
      };

      //allow accents in validation
      const normalizeName = (name: string) =>
            name.trim()
                  .toLowerCase()
                  .normalize("NFC")
                  .replace(/[\u0300-\u036f]/g, "");

      // Validate duplicate product

      const productExixts = otherProducts.some((product) =>
            normalizeName(product.name) === normalizeName(data.name));

      if (productExixts) {
            return {
                  isValid: false,
                  error: "Este producto ya está agregado"
            };
      };

      return {
            isValid: true,
            error: ""
      }
};

export const onlyLettersRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

// export const validateProduct = (data: Product, products: Products[]): ValidationResult => {
//       // Validate currency
//       if (products.length > 0 && products[0].currency !== data.currency) {
//             return {
//                   isValid: false,
//                   error: `Utilizas ${products[0].currency}. No puedes agregar otra moneda.`
//             };
//       };

//       //allow accents in validation
//       const normalizeName = (name: string) =>
//             name.trim()
//                   .toLowerCase()
//                   .normalize("NFC")
//                   .replace(/[\u0300-\u036f]/g, "");

//       // Validate duplicate product

//       const productExixts = products.some((product) =>
//             normalizeName(product.name) === normalizeName(data.nameProduct));

//       if (productExixts) {
//             return {
//                   isValid: false,
//                   error: "Este producto ya está agregado"
//             };
//       };

//       return {
//             isValid: true,
//             error: ""
//       }
// };