import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  addDoc,
  doc,
  updateDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "./AuthContext";
import { checkAnomaly } from "../api/anomaly";

const TransactionContext = createContext(null);

export function TransactionProvider({ children }) {
  const { user, getIdToken } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [anomalies, setAnomalies] = useState([]);
  const [loading, setLoading] = useState(true);

  // Real-time sync of transactions for the logged-in user
  useEffect(() => {
    if (!user) {
      setTransactions([]);
      setLoading(false);
      return;
    }
    const q = query(
      collection(db, "users", user.uid, "transactions"),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setTransactions(rows);
      setAnomalies(rows.filter((r) => r.anomaly?.isAnomaly));
      setLoading(false);
    });
    return unsub;
  }, [user]);

  // Real-time sync of budgets
  useEffect(() => {
    if (!user) return;
    const q = collection(db, "users", user.uid, "budgets");
    const unsub = onSnapshot(q, (snap) => {
      const b = {};
      snap.docs.forEach((d) => (b[d.id] = d.data().limit));
      setBudgets(b);
    });
    return unsub;
  }, [user]);

  // Adds a transaction, writes it to Firestore, then asks the backend
  // to run Claude-based anomaly detection and patches the doc with the result.
  const addTransaction = async (txn) => {
    if (!user) return;

    const docRef = await addDoc(collection(db, "users", user.uid, "transactions"), {
      ...txn,
      createdAt: serverTimestamp(),
      timestamp: new Date().toISOString(),
      anomaly: null,
    });

    try {
      const token = await getIdToken();
      const recent = transactions.slice(0, 20).map((t) => ({
        type: t.type,
        amount: t.amount,
        category: t.category,
        merchant: t.merchant,
        timestamp: t.timestamp,
      }));

      const result = await checkAnomaly(token, { newTransaction: txn, recentTransactions: recent });

      await updateDoc(doc(db, "users", user.uid, "transactions", docRef.id), {
        anomaly: result,
      });
    } catch (err) {
      console.error("Anomaly check failed (transaction still saved):", err);
    }

    return docRef.id;
  };

  const setBudget = async (category, limit) => {
    if (!user) return;
    await setDoc(doc(db, "users", user.uid, "budgets", category), { limit });
  };

  const balance = useMemo(() => {
    return transactions.reduce((sum, t) => {
      return t.type === "credit" ? sum + Number(t.amount) : sum - Number(t.amount);
    }, 0);
  }, [transactions]);

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "credit")
      .reduce((s, t) => s + Number(t.amount), 0);
    const expense = transactions
      .filter((t) => t.type === "debit")
      .reduce((s, t) => s + Number(t.amount), 0);
    return { income, expense };
  }, [transactions]);

  const spendByCategory = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === "debit")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + Number(t.amount);
      });
    return map;
  }, [transactions]);

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        loading,
        balance,
        totals,
        spendByCategory,
        budgets,
        setBudget,
        addTransaction,
        anomalies,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export const useTransactions = () => useContext(TransactionContext);
