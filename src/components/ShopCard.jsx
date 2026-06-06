export default function ShopCard({
  shop,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer hover:shadow-md transition"
    >
      <h2 className="font-bold text-lg">
        {shop.name}
      </h2>

      <p className="text-gray-500">
        {shop.address}
      </p>

      <div className="mt-2 flex justify-between">

        <span>
          ⭐ {shop.rating}
        </span>

        <span
          className={
            shop.delivery
              ? "text-green-600"
              : "text-red-500"
          }
        >
          {shop.delivery
            ? "Delivery"
            : "Pickup Only"}
        </span>

      </div>
    </div>
  );
}