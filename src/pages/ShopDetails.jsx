import { useEffect, useState } from "react";

import { getMenuByShop } from "../firebase/menuService";
import { useCart } from "../context/CartContext";
import BottomNav from "../components/BottomNav";

export default function ShopDetails({
  shop,
  setCurrentPage,
}) {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    async function loadMenu() {
      try {
        const data = await getMenuByShop(
          shop.code
        );

        setMenu(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    if (shop) {
      loadMenu();
    }
  }, [shop]);

  if (!shop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        No Shop Selected
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50 p-4 pb-24">

      <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
        <h1 className="text-3xl font-bold text-orange-600">
          {shop.name}
        </h1>

        <p className="mt-2 text-gray-500">
          {shop.address}
        </p>

        <div className="mt-2">
          ⭐ {shop.rating}
        </div>

        <div className="mt-2">
          {shop.delivery
            ? "🚚 Delivery Available"
            : "🏪 Pickup Only"}
        </div>
      </div>

      {loading && (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          Loading menu...
        </div>
      )}

      {!loading && menu.length === 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          No menu items found for this shop.
        </div>
      )}

      <div className="space-y-3">

        {menu.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl p-4 shadow-sm"
          >
            <h2 className="font-semibold text-lg">
              {item.name_en}
            </h2>

            <p className="text-sm text-gray-500">
              {item.name_te}
            </p>

            <div className="flex justify-between items-center mt-3">
              <p className="text-orange-600 font-bold text-lg">
                ₹{item.price}
              </p>

              <button
                onClick={() =>
                  addToCart({
                    ...item,
                    quantity: 1,
                  })
                }
                className="bg-black text-white px-4 py-2 rounded-xl"
              >
                Add To Cart
              </button>
            </div>

          </div>
        ))}

      </div>

      <BottomNav
        currentPage="shops"
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}