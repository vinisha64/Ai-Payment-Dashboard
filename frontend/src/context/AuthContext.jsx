import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, googleProvider } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsub;
  }, []);

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    // Create/update a user profile doc so it's easy to query users, balances, etc.
    const u = result.user;
    await setDoc(
      doc(db, "users", u.uid),
      {
        name: u.displayName,
        email: u.email,
        photoURL: u.photoURL,
        lastLogin: serverTimestamp(),
      },
      { merge: true }
    );
    return result;
  };

  const logout = () => signOut(auth);

  // Helper used by API calls that need to authenticate with the backend
  const getIdToken = () => (auth.currentUser ? auth.currentUser.getIdToken() : null);

  return (
    <AuthContext.Provider value={{ user, loading, loginWithGoogle, logout, getIdToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
