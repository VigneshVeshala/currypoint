import { useCart } from "../context/CartContext";
import BottomNav from "../components/BottomNav";
import { Trash2 } from "lucide-react";
import { createOrder } from "../firebase/orders";

export default function Cart({ setCurrentPage }) {
  const {
    cartItems,
    removeFromCart,
    clearCart,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) =>
      sum +
      item.price * (item.quantity || 1),
    0
  );

  async function placeOrder() {
    try {
      const user = JSON.parse(
        localStorage.getItem("currypoint-user")
      );

      if (!user) {
        alert("Please login first");
        return;
      }

      if (cartItems.length === 0) {
        alert("Your cart is empty");
        return;
      }

      await createOrder(
        user.phone,
        cartItems,
        total
      );

      clearCart();

      alert("🎉 Order placed successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to place order");
    }
  }

  return (
    <div className="min-h-screen bg-orange-50 p-4 pb-24">

      <h1 className="text-3xl font-bold text-orange-600 mb-5">
        Your Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
          <p className="text-gray-500">
            No items added yet
          </p>
        </div>
      ) : (
        <div className="space-y-3">

          {cartItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-4 flex justify-between items-center shadow-sm"
            >
              <div>
                <h2 className="font-semibold">
                  {item.name_en}
                </h2>

                <p className="text-sm text-gray-500">
                  {item.name_te}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  Quantity: {item.quantity || 1}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <p className="font-bold text-orange-600">
                  ₹
                  {item.price *
                    (item.quantity || 1)}
                </p>

                <button
                  onClick={() =>
                    removeFromCart(index)
                  }
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          <div className="bg-white rounded-2xl p-5 shadow-sm mt-4">

            <div className="flex justify-between mb-4">
              <span className="font-medium">
                Total
              </span>

              <span className="font-bold text-xl text-orange-600">
                ₹{total}
              </span>
            </div>

            <button
              onClick={placeOrder}
              className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800"
            >
              Place Order
            </button>

          </div>

        </div>
      )}

      <BottomNav
        currentPage="cart"
        setCurrentPage={setCurrentPage}
      />

    </div>
  );
}