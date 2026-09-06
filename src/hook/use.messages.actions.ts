import type { Message } from "@/schemas/room.shema";

import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";

import {
  useFirestore,
  useUser,
} from "reactfire";

export const useMessageActions = (roomId: string) => {
  const { data: user } = useUser();
  const db = useFirestore();

  const messagesRef = collection(
    db,
    "rooms",
    roomId,
    "messages"
  );

  const sendMessage = async (text: string) => {
    if (!user) {
      throw new Error("No hay usuario autenticado");
    }

    if (!text.trim()) {
      return;
    }

    const timestamp = serverTimestamp();

    const messageData: Omit<Message, "id"> = {
      senderId: user.uid,
      text: text.trim(),
      timestamp,
    };

    const lastMessage = {
      senderId: user.uid,
      text: text.trim(),
      timestamp,
    };

    const roomRef = doc(
      db,
      "rooms",
      roomId
    );

    await Promise.all([
      addDoc(messagesRef, messageData),
      updateDoc(roomRef, {
        lastMessage,
      }),
    ]);
  };

  return {
    sendMessage,
  };
};