import ProductForm from "../ProductForm"
import { useProducts } from "@/hooks/useProducts";
import ProductTable from "../ProductTable";
import CartProducts from "../CartProducts";

const AdminHeader = () => {
      const { isValidProduct } = useProducts();

      return (
            <main className="flex flex-col w-full min-h-screen p-2 bg-green-200/50">

                  <CartProducts />
                  <ProductForm />

                  <div className={isValidProduct
                        ? "shadow-2xl rounded-sm mt-5"
                        : " text-center mt-5"
                  }>
                        {isValidProduct
                              ? <ProductTable />
                              : "No hay productos agregados"}
                  </div>
            </main>
      )
}

export default AdminHeader