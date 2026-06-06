import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  getDocs,
} from "firebase/firestore";

import { db } from "./config";

/*
  Create a new order
*/
export async function createOrder(
  userPhone,
  items,
  total
) {
  return await addDoc(
    collection(db, "orders"),
    {
      userPhone,
      items,
      total,
      status: "placed",
      createdAt: serverTimestamp(),
    }
  );
}

/*
  Get all orders for a specific user
*/
export async function getOrdersByPhone(
  phone
) {
  const q = query(
    collection(db, "orders"),
    where("userPhone", "==", phone)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}
import {
  onSnapshot,
} from "firebase/firestore";

export function subscribeToOrders(
  phone,
  callback
) {
  const q = query(
    collection(db, "orders"),
    where("userPhone", "==", phone)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const data =
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

      callback(data);
    }
  );
}