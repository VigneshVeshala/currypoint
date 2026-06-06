import { useState } from "react";

import Cart from "./pages/Cart";
import OrderHistory from "./pages/OrderHistory";
import Shops from "./pages/Shops";
import ShopDetails from "./pages/ShopDetails";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

function App() {
  const user = JSON.parse(
    localStorage.getItem("currypoint-user")
  );

  const [currentPage, setCurrentPage] =
    useState("shops");

  const [selectedShop, setSelectedShop] =
    useState(null);

  if (!user) {
    return <Login />;
  }

  return (
    <>
      {currentPage === "shops" && (
        <Shops
          setCurrentPage={setCurrentPage}
          setSelectedShop={setSelectedShop}
        />
      )}

      {currentPage === "shop-details" && (
        <ShopDetails
          shop={selectedShop}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === "cart" && (
        <Cart
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === "orders" && (
        <OrderHistory
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === "profile" && (
        <Profile
          setCurrentPage={setCurrentPage}
        />
      )}
    </>
  );
}

export default App;