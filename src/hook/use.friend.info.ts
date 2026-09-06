import type { UserFirestore } from "@/schemas/user.schemas";

import { doc, onSnapshot } from "firebase/firestore";

import { useFirestore, useUser } from "reactfire";

import { useEffect, useState } from "react";

export const useFriendInfo = (friendUID: string) => {
  const db = useFirestore();
  const { data: user } = useUser();

  const [friend, setFriend] = useState<UserFirestore | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!user || !friendUID) {
      return;
    }

    const friendRef = doc(db, "users", friendUID);

    const unsubscribe = onSnapshot(
      friendRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          setFriend(null);
          setError(new Error("El usuario no existe."));
          setLoading(false);
          return;
        }

        const friendData = snapshot.data() as UserFirestore;

        setFriend(friendData);
        setError(null);
        setLoading(false);
      },
      (firebaseError) => {
        console.error("ERROR LISTENER FRIEND INFO:", firebaseError);

        setFriend(null);
        setError(firebaseError);
        setLoading(false);
      }
    );

    return () => {
      unsubscribe();
    };
  }, [db, user, friendUID]);

  return {
    friend,
    loading,
    error,
  };
};
