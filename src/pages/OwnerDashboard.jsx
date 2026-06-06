import { useEffect, useState } from "react";

import {
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase/config";
import { subscribeToCurries } from "../firebase/shops";

export default function OwnerDashboard() {

  const [curries, setCurries] = useState([]);

  useEffect(() => {

    const unsubscribe = subscribeToCurries(
      (data) => {
        setCurries(data);
      }
    );

    return () => unsubscribe();

  }, []);

  async function toggleStatus(item) {

    const nextStatus =
      item.status === "available"
        ? "sold_out"
        : "available";

    await updateDoc(
      doc(db, "curries", item.id),
      {
        status: nextStatus,
      }
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-4">

      <h1 className="text-3xl font-bold mb-6">
        Owner Dashboard
      </h1>

      <div className="space-y-3">

        {curries.map((item) => (

          <div
            key={item.id}
            className="bg-white text-black rounded-2xl p-4 flex justify-between items-center"
          >

            <div>
              <h2 className="font-semibold">
                {item.name_en}
              </h2>

              <p className="text-sm text-gray-500">
                {item.status}
              </p>
            </div>

            <button
              onClick={() => toggleStatus(item)}
              className={`px-4 py-2 rounded-xl text-sm font-medium ${
                item.status === "available"
                  ? "bg-red-500 text-white"
                  : "bg-green-500 text-white"
              }`}
            >
              {item.status === "available"
                ? "Mark Sold Out"
                : "Mark Available"}
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}