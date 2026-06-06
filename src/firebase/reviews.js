import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "./config";

export async function addReview(
  shopId,
  userPhone,
  rating,
  comment
) {
  return addDoc(
    collection(db, "reviews"),
    {
      shopId,
      userPhone,
      rating,
      comment,
    }
  );
}

export async function getReviews(
  shopId
) {
  const q = query(
    collection(db, "reviews"),
    where("shopId", "==", shopId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}