import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import { db } from "./config";

export function subscribeToCurries(callback) {

  return onSnapshot(
    collection(db, "curries"),
    (snapshot) => {

      const curries = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      callback(curries);
    }
  );
}