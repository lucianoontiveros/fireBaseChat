import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import {
  AuthProvider,
  FirestoreProvider,
  StorageProvider,
  useFirebaseApp,
} from "reactfire";

interface Props {
  children?: React.ReactNode;
}

const FiraBaseServices = ({ children }: Props) => {
  // Viene de el huook de firebase que nos ayuda con una configuración más simple.
  const app = useFirebaseApp();
  // Auth viene de la liberaria de firebase.
  const auth = getAuth(app);
  const firestore = getFirestore(app);
  const storage = getStorage(app);
  return (
    <AuthProvider sdk={auth}>
      <FirestoreProvider sdk={firestore}>
        <StorageProvider sdk={storage}>{children}</StorageProvider>
      </FirestoreProvider>
    </AuthProvider>
  );
};

export default FiraBaseServices;
