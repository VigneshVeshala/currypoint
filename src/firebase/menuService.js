import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "./config";

export async function getMenuByShop(
  shopCode
) {
  const q = query(
    collection(db, "curries"),
    where("shopId", "==", shopCode)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}