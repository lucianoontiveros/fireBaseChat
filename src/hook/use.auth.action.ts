import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type AuthError,
} from "firebase/auth";
import { useState } from "react";
import { useAuth, useUser } from "reactfire";
import { useUserAction } from "./use.user.actions";

export interface AuthActionResponse {
  success: boolean;
  error: AuthError | null;
}

export const useAuthAction = () => {
  const [loading, setLoading] = useState(false);
  const auth = useAuth();
  const { data: user } = useUser();

  const { createOrUpdateUser } = useUserAction();

  const executeAuthAction = async (
    action: () => Promise<unknown>
  ): Promise<AuthActionResponse> => {
    setLoading(true);
    try {
      await action();
      return {
        success: true,
        error: null,
      };
    } catch (error) {
      const authError = error as AuthError;

      return {
        success: false,
        error: authError,
      };
    } finally {
      setLoading(false);
    }
  };

  const login = (data: { email: string; password: string }) =>
    executeAuthAction(async () => {
      await signInWithEmailAndPassword(auth, data.email, data.password);
    });

  const register = (data: {
    email: string;
    password: string;
    displayName: string;
  }) =>
    executeAuthAction(async () => {
      const currentUser = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      if (currentUser.user) {
        await updateProfile(currentUser.user, {
          displayName: data.displayName,
        });

        await createOrUpdateUser(currentUser.user);
        await currentUser.user.reload();
      }
    });

  const loginWithGoogle = () => {
    const provider = new GoogleAuthProvider();
    return executeAuthAction(async () => {
      const data = await signInWithPopup(auth, provider);
      await createOrUpdateUser(data.user);
    });
  };

  const logout = () => executeAuthAction(() => signOut(auth));

  const updateUserProfile = (data: {
    displayName: string;
    photoURL?: string;
  }) => {
    return executeAuthAction(async () => {
      if (!user) {
        throw new Error("user is not authenticated");
      }
      await updateProfile(user, {
        displayName: data.displayName || user.displayName,
        photoURL: data.photoURL || user.photoURL,
      });
      await createOrUpdateUser(user);
    });
  };

  return {
    loading,
    login,
    register,
    loginWithGoogle,
    logout,
    updateUserProfile,
  };
};

/*
  const login = async (data: {
    email: string;
    password: string;
  }): Promise<AuthActionResponse> => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      return {
        success: true,
        error: null,
      };
    } catch (error) {
      const authError = error as AuthError;

      return {
        success: false,
        error: authError,
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: {
    email: string;
    password: string;
  }): Promise<AuthActionResponse> => {
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      return {
        success: true,
        error: null,
      };
    } catch (error) {
      const authError = error as AuthError;
      return {
        success: false,
        error: authError,
      };
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async (): Promise<AuthActionResponse> => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      return {
        success: true,
        error: null,
      };
    } catch (error) {
      const authError = error as AuthError;
      return {
        success: false,
        error: authError,
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = async (): Promise<AuthActionResponse> => {
    setLoading(true);
    try {
      await signOut(auth);
      return {
        success: true,
        error: null,
      };
    } catch (error) {
      const authError = error as AuthError;
      return {
        success: false,
        error: authError,
      };
    } finally {
      setLoading(false);
    }
  };
*/
