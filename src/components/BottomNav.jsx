import {
  Store,
  ShoppingCart,
  ClipboardList,
  User,
} from "lucide-react";

import { useCart } from "../context/CartContext";

export default function BottomNav({
  currentPage,
  setCurrentPage,
}) {
  const { cartItems } = useCart();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around items-center h-16 shadow-md z-50">

      {/* Shops */}
      <button
        onClick={() => setCurrentPage("shops")}
        className={`flex flex-col items-center ${
          currentPage === "shops"
            ? "text-orange-600"
            : "text-gray-500"
        }`}
      >
        <Store size={22} />
        <span className="text-xs">Shops</span>
      </button>

      {/* Cart */}
      <button
        onClick={() => setCurrentPage("cart")}
        className={`flex flex-col items-center relative ${
          currentPage === "cart"
            ? "text-orange-600"
            : "text-gray-500"
        }`}
      >
        <ShoppingCart size={22} />

        {cartItems.length > 0 && (
          <span className="absolute -top-1 right-0 bg-orange-600 text-white text-[10px] rounded-full px-1.5">
            {cartItems.length}
          </span>
        )}

        <span className="text-xs">Cart</span>
      </button>

      {/* Orders */}
      <button
        onClick={() => setCurrentPage("orders")}
        className={`flex flex-col items-center ${
          currentPage === "orders"
            ? "text-orange-600"
            : "text-gray-500"
        }`}
      >
        <ClipboardList size={22} />
        <span className="text-xs">Orders</span>
      </button>

      {/* Profile */}
      <button
        onClick={() => setCurrentPage("profile")}
        className={`flex flex-col items-center ${
          currentPage === "profile"
            ? "text-orange-600"
            : "text-gray-500"
        }`}
      >
        <User size={22} />
        <span className="text-xs">Profile</span>
      </button>

    </div>
  );
}