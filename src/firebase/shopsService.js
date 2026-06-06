import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "./config";

export async function getShops() {
  const snapshot =
    await getDocs(
      collection(db, "shops")
    );

  return snapshot.docs.map(
    (doc) => ({
      id: doc.id,
      ...doc.data(),
    })
  );
}