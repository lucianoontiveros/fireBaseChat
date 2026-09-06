import { collection, onSnapshot, orderBy, query } from "firebase/firestore";

import { useFirestore, useUser } from "reactfire";

import { useEffect, useState } from "react";

import type { Message } from "@/schemas/room.shema";

export const useMessages = (roomId: string) => {
  const db = useFirestore();
  const { data: user } = useUser();

  const hasValidRoom = Boolean(user && roomId);

  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(hasValidRoom);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!user || !roomId) {
      return;
    }

    const messagesRef = collection(db, "rooms", roomId, "messages");

    const messagesQuery = query(messagesRef, orderBy("timestamp", "asc"));

    const unsubscribe = onSnapshot(
      messagesQuery,
      (snapshot) => {
        const messages = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Message[];

        setMessages(messages);
        setLoading(false);
        setError(null);
      },
      (error) => {
        setError(error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [db, roomId, user]);

  return {
    messages,
    loading,
    error,
  };
};
