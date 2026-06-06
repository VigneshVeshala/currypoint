import { useCart } from "../context/CartContext";
export default function CurryCard({ item }) {
  const { addToCart } = useCart();

  const statusStyles = {
    available: "bg-green-100 text-green-700",
    low: "bg-yellow-100 text-yellow-700",
    sold_out: "bg-red-100 text-red-700",
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex justify-between items-center">
      
      <div>
        <h2 className="font-semibold text-lg">
          {item.name_en}
        </h2>

        <p className="text-sm text-gray-500">
          {item.name_te}
        </p>

        <div
          className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${statusStyles[item.status]}`}
        >
          {item.status === "available"
            ? "Available"
            : item.status === "low"
            ? "Low Stock"
            : "Sold Out"}
        </div>
      </div>

      <div className="text-right">
        <p className="font-bold text-xl text-orange-600">
          ₹{item.price}
        </p>

   <button
  disabled={item.status === "sold_out"}
  onClick={() => addToCart(item)}
  className={`mt-3 px-4 py-2 rounded-xl text-sm font-medium transition
    ${
      item.status === "sold_out"
        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
        : "bg-black text-white hover:scale-105"
    }`}
>
  Add
</button>
      </div>

    </div>
  );
}