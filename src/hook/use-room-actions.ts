import type { Room } from "@/schemas/room.shema";
import { collection, query, where } from "firebase/firestore";
import { useFirestore, useFirestoreCollectionData, useUser } from "reactfire";

export const useRoomAction = () => {
  const db = useFirestore();
  const { data: user } = useUser();

  const roomRef = collection(db, "rooms");
  const roomQuery = query(
    roomRef,
    where("participants", "array-contains", user?.uid)
  );
  const { data: rooms } = useFirestoreCollectionData(roomQuery, {
    suspense: true,
    idField: "id",
  });
  return {
    rooms: rooms as Room[],
  };
};
