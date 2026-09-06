import { collection, onSnapshot, query, where } from "firebase/firestore";

import { useFirestore, useUser } from "reactfire";

import { useEffect, useState } from "react";

import type { Room } from "@/schemas/room.shema";

export const useRooms = () => {
  const db = useFirestore();
  const { data: user } = useUser();

  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(Boolean(user));
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!user) {
      return;
    }

    const roomsRef = collection(db, "rooms");

    const roomsQuery = query(
      roomsRef,
      where("participants", "array-contains", user.uid)
    );

    const unsubscribe = onSnapshot(
      roomsQuery,
      (snapshot) => {
        const rooms = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Room[];

        setRooms(rooms);
        setLoading(false);
        setError(null);
      },
      (error) => {
        setError(error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [db, user]);

  return {
    rooms,
    loading,
    error,
  };
};
