import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdmindLayout from "./components/pagesShopping/AdmindLayout"
import AdminHeader from "./components/pagesShopping/AdminHeader";
import PurchaseSummary from "./components/pagesShopping/PurchaseSummary";
import Purchases from "./components/pagesShopping/Purchases";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        {/* Main layout */}
        <Route element={<AdmindLayout />} >
          {/* Main page */}
          <Route index element={<AdminHeader />} />
          {/* Next purchases page */}
          <Route
            path="Purchases"
            element={<Purchases />}
          />
          <Route
            path="resumen-compras"
            element={<PurchaseSummary />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
