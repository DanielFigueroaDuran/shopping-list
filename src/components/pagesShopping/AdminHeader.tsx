import ProductForm from "../ProductForm"
import { useProducts } from "@/hooks/useProducts";
import ProductTable from "../ProductTable";
import CartProducts from "../CartProducts";

const AdminHeader = () => {
      const { state } = useProducts();

      const isValidProduct = state.products.length > 0;

      return (
            <main className="flex flex-col w-full min-h-full p-4 border border-gray-400">
                  <div className="hidden lg:block border-2">
                        <CartProducts />
                  </div>
                  <ProductForm />

                  <div className="shadow-2xl rounded-sm mt-5 ">
                        {isValidProduct ? <ProductTable /> : ' No hay Articulos a la lista de Compras'}
                  </div>
            </main>
      )
}

export default AdminHeader