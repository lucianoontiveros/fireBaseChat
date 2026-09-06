import { useEffect, useState } from "react";

import { useFirestore, useUser } from "reactfire";

import { collection, onSnapshot, query, where } from "firebase/firestore";

import type { Task } from "@/schemas/tasks.shema";

export const useTask = () => {
  const { data: user } = useUser();
  const db = useFirestore();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!user) {
      return;
    }

    const tasksRef = collection(db, "tasks");

    const tasksQuery = query(tasksRef, where("userId", "==", user.uid));

    const unsubscribe = onSnapshot(
      tasksQuery,
      (snapshot) => {
        const tasksData: Task[] = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        })) as Task[];

        setTasks(tasksData);
        setError(null);
        setIsLoading(false);
      },
      (firebaseError) => {
        setTasks([]);
        setError(firebaseError);
        setIsLoading(false);
      }
    );

    return () => {
      unsubscribe();
    };
  }, [db, user]);

  return {
    tasks,
    isLoading,
    error,
  };
};
