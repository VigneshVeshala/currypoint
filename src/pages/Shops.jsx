import { useEffect, useState } from "react";

import BottomNav from "../components/BottomNav";
import ShopCard from "../components/ShopCard";

import { getShops } from "../firebase/shopsService";

export default function Shops({
  setCurrentPage,
  setSelectedShop,
}) {
  const [shops, setShops] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadShops() {
      const data = await getShops();
      setShops(data);
    }

    loadShops();
  }, []);

  const filteredShops = shops.filter((shop) =>
    shop.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-orange-50 p-4 pb-24">

      <h1 className="text-3xl font-bold text-orange-600 mb-5">
        Curry Shops
      </h1>

      <input
        type="text"
        placeholder="Search shops..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full p-3 border rounded-xl mb-4"
      />

      <div className="space-y-4">

        {filteredShops.map((shop) => (
          <ShopCard
            key={shop.id}
            shop={shop}
            onClick={() => {
              setSelectedShop(shop);
              setCurrentPage("shop-details");
            }}
          />
        ))}

      </div>

      <BottomNav
        currentPage="shops"
        setCurrentPage={setCurrentPage}
      />

    </div>
  );
}