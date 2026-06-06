import { useEffect, useState } from "react";

import CurryCard from "../components/CurryCard";
import BottomNav from "../components/BottomNav";
import Header from "../components/Header";

import { subscribeToCurries } from "../firebase/shops";

export default function Discovery({
  setCurrentPage,
}) {

  const [curries, setCurries] = useState([]);

  useEffect(() => {

    const unsubscribe = subscribeToCurries(
      (data) => {
        setCurries(data);
      }
    );

    return () => unsubscribe();

  }, []);

  return (
    <div className="min-h-screen bg-orange-50 p-4 pb-24">

      <Header />

      <div className="space-y-3">

        {curries.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
            Loading curries...
          </div>
        ) : (
          curries.map((item) => (
            <CurryCard
              key={item.id}
              item={item}
            />
          ))
        )}

      </div>

      <BottomNav
        currentPage="home"
        setCurrentPage={setCurrentPage}
      />

    </div>
  );
}