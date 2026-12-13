import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdmindLayout from "./components/pagesShopping/AdmindLayout"
import UpcomingPurchases from './components/pagesShopping/UpcomingPurchases';
import AdminHeader from "./components/pagesShopping/AdminHeader";
import PurchaseSummary from "./components/pagesShopping/PurchaseSummary";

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
            path="proximas-compras"
            element={<UpcomingPurchases />}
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
