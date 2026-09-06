import type { Room } from "@/schemas/room.shema";

import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";

import { useFirestore, useUser } from "reactfire";

export const useRoomAction = () => {
  const db = useFirestore();
  const { data: user } = useUser();

  const roomRef = collection(db, "rooms");

  const searchUserWithEmail = async (email: string) => {
    const userRef = collection(db, "users");

    const userQuery = query(userRef, where("email", "==", email));

    const querySnapshot = await getDocs(userQuery);

    if (querySnapshot.empty) {
      throw new Error("No se encontró un usuario con ese correo electrónico");
    }

    const doc = querySnapshot.docs[0];

    return {
      uid: doc.id,
      ...doc.data(),
    };
  };

  const findOrCreateRoom = async (friendEmail: string) => {
    if (!user) {
      return {
        success: false,
        message: "401 no autorizado",
        roomId: null,
      };
    }

    if (user.email === friendEmail) {
      throw new Error("No puedes crear una sala contigo mismo");
    }

    const friend = await searchUserWithEmail(friendEmail);

    if (!friend) {
      return {
        success: false,
        message: "404 No se encontró un usuario con ese correo electrónico",
        roomId: null,
      };
    }

    // Buscamos solamente las salas donde participa
    // el usuario actual.
    const roomQuery = query(
      roomRef,
      where("participants", "array-contains", user.uid)
    );

    const roomSnapshot = await getDocs(roomQuery);

    const existingRoom = roomSnapshot.docs.find((doc) => {
      const room = doc.data();

      return room.participants.includes(friend.uid);
    });

    if (existingRoom) {
      return {
        success: true,
        message: "Sala existente",
        roomId: existingRoom.id,
      };
    }

    const newRoom: Omit<Room, "id"> = {
      createdAt: serverTimestamp(),
      participants: [user.uid, friend.uid],
      lastMessage: null,
    };

    const document = await addDoc(roomRef, newRoom);

    return {
      success: true,
      message: "Sala creada",
      roomId: document.id,
    };
  };

  return {
    findOrCreateRoom,
  };
};
