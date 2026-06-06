import { useEffect, useState } from "react";
import { subscribeToOrders } from "../firebase/orders";
import BottomNav from "../components/BottomNav";

export default function OrderHistory({
  setCurrentPage,
}) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem(
        "currypoint-user"
      )
    );

    if (!user) return;

    const unsubscribe =
      subscribeToOrders(
        user.phone,
        (data) => {
          setOrders(data);
        }
      );

    return () => unsubscribe();

  }, []);

  return (
    <div className="min-h-screen bg-orange-50 p-4 pb-24">

      <h1 className="text-3xl font-bold text-orange-600 mb-5">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
          No Orders Yet
        </div>
      ) : (
        <div className="space-y-4">

          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-4 shadow-sm"
            >

              <p className="text-xs text-gray-500">
                Order ID
              </p>

              <p className="font-semibold break-all">
                {order.id}
              </p>

              <div className="mt-3">
                <span className="text-gray-500">
                  Total:
                </span>

                <span className="ml-2 font-bold text-orange-600">
                  ₹{order.total}
                </span>
              </div>

              <div className="mt-3">
                <span className="text-gray-500">
                  Status:
                </span>

                <span
                  className={`ml-2 px-2 py-1 rounded-full text-xs font-medium
                  ${
                    order.status === "placed"
                      ? "bg-yellow-100 text-yellow-700"
                      : order.status === "preparing"
                      ? "bg-blue-100 text-blue-700"
                      : order.status === "ready"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="mt-4">
                <p className="font-medium">
                  Items
                </p>

                <ul className="list-disc ml-5 text-sm text-gray-600">
                  {order.items?.map(
                    (item, index) => (
                      <li key={index}>
                        {item.name_en}
                      </li>
                    )
                  )}
                </ul>
              </div>

            </div>
          ))}

        </div>
      )}

      <BottomNav
        currentPage="orders"
        setCurrentPage={setCurrentPage}
      />

    </div>
  );
}