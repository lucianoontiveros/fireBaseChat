import {
  useFirestore,
  useUser,
} from "reactfire";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

export const useTaskAction = () => {
  const { data: user } = useUser();

  const db = useFirestore();

  /*
   * =====================================================
   * CREAR TAREA
   * =====================================================
   */

  const createTask = async (data: {
    title: string;
    description: string;
  }) => {
    if (!user) {
      throw new Error("User not authenticated");
    }

    const taskCollectionRef = collection(
      db,
      "tasks"
    );

    const newTask = {
      title: data.title,
      description: data.description,
      completed: false,
      userId: user.uid,
    };

    return await addDoc(
      taskCollectionRef,
      newTask
    );
  };

  /*
   * =====================================================
   * ELIMINAR TAREA
   * =====================================================
   */

  const deleteTask = async (
    taskId: string
  ) => {
    if (!user) {
      throw new Error("User not authenticated");
    }

    const taskDoc = doc(
      db,
      "tasks",
      taskId
    );

    return await deleteDoc(taskDoc);
  };

  /*
   * =====================================================
   * COMPLETAR / DESCOMPLETAR TAREA
   * =====================================================
   */

  const toggleTaskCompletion = async (
    taskId: string,
    completed: boolean
  ) => {
    if (!user) {
      throw new Error("User not authenticated");
    }

    const taskDoc = doc(
      db,
      "tasks",
      taskId
    );

    return await updateDoc(
      taskDoc,
      {
        completed: !completed,
      }
    );
  };

  /*
   * =====================================================
   * ACTUALIZAR TAREA
   * =====================================================
   */

  const updateTask = async (
    taskId: string,
    data: {
      title: string;
      description: string;
    }
  ) => {
    if (!user) {
      throw new Error("User not authenticated");
    }

    const taskDoc = doc(
      db,
      "tasks",
      taskId
    );

    return await updateDoc(
      taskDoc,
      {
        title: data.title,
        description: data.description,
      }
    );
  };

  /*
   * =====================================================
   * RETURN
   * =====================================================
   */

  return {
    createTask,
    deleteTask,
    toggleTaskCompletion,
    updateTask,
  };
};