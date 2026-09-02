import { useEffect, useState } from "react";
import { useFirestore, useUser } from "reactfire";
import {
  collection,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";

import type { Task } from "@/schemas/tasks.shema";

export const useTask = () => {
  const { data: user } = useUser();
  const db = useFirestore();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  /*
   * =====================================================
   * USUARIO CON SUSCRIPCIÓN ACTIVA
   * =====================================================
   *
   * Identifica qué usuario tiene actualmente
   * una suscripción activa a Firestore.
   *
   * Esto evita mostrar las tareas del usuario anterior
   * mientras se establece la nueva suscripción.
   */

  const [subscribedUserId, setSubscribedUserId] =
    useState<string | null>(null);

  /*
   * =====================================================
   * SUSCRIPCIÓN A FIRESTORE
   * =====================================================
   */

  useEffect(() => {

    if (!user) {
      return;
    }

    const taskCollectionRef = collection(
      db,
      "tasks"
    );
    const taskQuery = query(
      taskCollectionRef,
      where("userId", "==", user.uid)
    );

    /*
     * ===================================================
     * LISTENER FIRESTORE
     * ===================================================
     */

    const unsubscribe = onSnapshot(
      taskQuery,

      (snapshot) => {
        const tasksData: Task[] =
          snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data(),
          })) as Task[];

        setTasks(tasksData);
        setError(null);
        setIsLoading(false);
        setSubscribedUserId(user.uid);
      },

 

      (firebaseError) => {
        setTasks([]);
        setError(firebaseError);
        setIsLoading(false);
        setSubscribedUserId(user.uid);
      }
    );


    return () => {
      unsubscribe();
    };
  }, [db, user]);

 
  const currentTasks =
    user && subscribedUserId === user.uid
      ? tasks
      : [];

  const currentError =
    user && subscribedUserId === user.uid
      ? error
      : null;

  const currentLoading =
    !!user && subscribedUserId !== user.uid
      ? true
      : isLoading;


  return {
    tasks: currentTasks,
    isLoading: currentLoading,
    error: currentError,
  };
};