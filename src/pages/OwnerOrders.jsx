import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase/config";

export default function OwnerOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "orders"),
      (snapshot) => {
        const data = snapshot.docs.map(
          (doc) => ({
            id: doc.id,
            ...doc.data(),
          })
        );

        setOrders(data);
      }
    );

    return () => unsubscribe();
  }, []);

  async function updateStatus(
    orderId,
    status
  ) {
    await updateDoc(
      doc(db, "orders", orderId),
      {
        status,
      }
    );
  }

  return (
    <div className="min-h-screen bg-black p-4 text-white">

      <h1 className="text-3xl font-bold mb-6">
        Owner Orders
      </h1>

      <div className="space-y-4">

        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white text-black rounded-2xl p-4"
          >

            <p>
              Customer:
              <span className="font-semibold ml-2">
                {order.userPhone}
              </span>
            </p>

            <p className="mt-2">
              Total:
              <span className="font-bold text-orange-600 ml-2">
                ₹{order.total}
              </span>
            </p>

            <p className="mt-2">
              Status:
              <span className="ml-2 font-semibold">
                {order.status}
              </span>
            </p>

            <div className="flex gap-2 mt-4 flex-wrap">

              <button
                onClick={() =>
                  updateStatus(
                    order.id,
                    "preparing"
                  )
                }
                className="bg-yellow-500 text-white px-3 py-2 rounded-lg"
              >
                Preparing
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    order.id,
                    "ready"
                  )
                }
                className="bg-blue-500 text-white px-3 py-2 rounded-lg"
              >
                Ready
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    order.id,
                    "delivered"
                  )
                }
                className="bg-green-600 text-white px-3 py-2 rounded-lg"
              >
                Delivered
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}