import type { UserFirestore } from "@/schemas/user.schemas";
import type { User } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useFirestore } from "reactfire";

export const useUserAction = () => {
  const db = useFirestore();
  const createOrUpdateUser = async (user: User) => {
    if (!user) {
      throw new Error("Usuario no disponible");
    }
    // Referenciar el documento del usuario en firestore
    const userDocRef = doc(db, "users", user.uid);
    const userData: UserFirestore = {
      uid: user.uid,
      email: user.email,
      photoURL: user.photoURL || "",
      displayName: user.displayName || user.email.split("@")[0],
    };

    return await setDoc(userDocRef, userData, { merge: true });
  };

  return { createOrUpdateUser };
};
