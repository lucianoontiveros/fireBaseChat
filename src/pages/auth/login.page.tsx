import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useAuth } from "reactfire";

const LoginPage = () => {
  const auth = useAuth();
  const handleClickGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      console.log("User signed in successfully");
    } catch (error) {
      console.log("Error signing in with Google:", error);
    }
  };
  return (
    <div>
      <h1>LoginPage</h1>
      <button onClick={handleClickGoogle}> Sign in Google</button>
    </div>
  );
};

export default LoginPage;
