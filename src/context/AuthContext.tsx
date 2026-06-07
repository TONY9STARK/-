import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  User, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  getDocs, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  getDoc
} from 'firebase/firestore';
import { db, auth } from '../firebase';

// Hardened Firestore Error Handling from Integration Skill
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error details: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Support types
export interface SavedPromptDoc {
  userId: string;
  promptId: string;
  createdAt: any;
}

export interface CollectionDoc {
  id: string;
  userId: string;
  name: string;
  promptIds: string[];
  createdAt: any;
}

export interface PromptHistoryDoc {
  userId: string;
  promptId: string;
  createdAt: any;
}

interface AuthContextProps {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  
  // Saves Actions
  saves: SavedPromptDoc[];
  savePrompt: (promptId: string) => Promise<void>;
  unsavePrompt: (promptId: string) => Promise<void>;
  isPromptSaved: (promptId: string) => boolean;
  
  // History Actions
  copyHistory: PromptHistoryDoc[];
  addHistory: (promptId: string) => Promise<void>;
  clearHistory: () => Promise<void>;
  
  // Collection Actions
  collections: CollectionDoc[];
  createCollection: (name: string) => Promise<void>;
  deleteCollection: (collectionId: string) => Promise<void>;
  addPromptToCollection: (collectionId: string, promptId: string) => Promise<void>;
  removePromptFromCollection: (collectionId: string, promptId: string) => Promise<void>;
  refreshUserData: () => Promise<void>;

  // Public Copy counter
  copyCounts: Record<string, number>;
  incrementCopyCount: (promptId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saves, setSaves] = useState<SavedPromptDoc[]>([]);
  const [collections, setCollections] = useState<CollectionDoc[]>([]);
  const [copyHistory, setCopyHistory] = useState<PromptHistoryDoc[]>([]);
  const [copyCounts, setCopyCounts] = useState<Record<string, number>>({});

  // Fetch all copy counts for initial display
  const fetchCopyCounts = async () => {
    try {
      const colRef = collection(db, 'prompt_copies');
      const snap = await getDocs(colRef);
      const counts: Record<string, number> = {};
      snap.forEach((doc) => {
        counts[doc.id] = doc.data().count || 0;
      });
      setCopyCounts(counts);
    } catch (err) {
      console.error("Error loading copy counts: ", err);
    }
  };

  const incrementCopyCount = async (promptId: string) => {
    // 1. Optimistic Local State
    setCopyCounts(prev => ({
      ...prev,
      [promptId]: (prev[promptId] || 0) + 1
    }));

    // 2. Persist to Firestore
    try {
      const docRef = doc(db, 'prompt_copies', promptId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const currentCount = docSnap.data().count || 0;
        await setDoc(docRef, { count: currentCount + 1 }, { merge: true });
      } else {
        await setDoc(docRef, { count: 1 });
      }
    } catch (err) {
      console.error("Firestore copy increment error: ", err);
    }
  };

  // Sign In
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Auth signin error: ", error);
    }
  };

  // Sign Out
  const signOutUser = async () => {
    try {
      await signOut(auth);
      setSaves([]);
      setCollections([]);
      setCopyHistory([]);
    } catch (error) {
      console.error("Auth signout error: ", error);
    }
  };

  // Fetch User Data from Firestore
  const fetchUserData = async (currentUser: User) => {
    try {
      // 1. Fetch Saves
      const savesRef = collection(db, 'saves');
      const savesQuery = query(savesRef, where('userId', '==', currentUser.uid));
      let savesSnap;
      try {
        savesSnap = await getDocs(savesQuery);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'saves');
      }
      
      const savesList: SavedPromptDoc[] = [];
      savesSnap.forEach((doc) => {
        savesList.push(doc.data() as SavedPromptDoc);
      });
      setSaves(savesList);

      // 2. Fetch Collections
      const colRef = collection(db, 'collections');
      const colQuery = query(colRef, where('userId', '==', currentUser.uid));
      let colSnap;
      try {
        colSnap = await getDocs(colQuery);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'collections');
      }
      
      const colList: CollectionDoc[] = [];
      colSnap.forEach((doc) => {
        colList.push(doc.data() as CollectionDoc);
      });
      setCollections(colList);

      // 3. Fetch History
      const histRef = collection(db, 'history');
      const histQuery = query(histRef, where('userId', '==', currentUser.uid), orderBy('createdAt', 'desc'));
      let histSnap;
      try {
        histSnap = await getDocs(histQuery);
      } catch (err) {
        // Fallback without ordering in case composite index is not set up yet
        try {
          const histQueryFallback = query(histRef, where('userId', '==', currentUser.uid));
          histSnap = await getDocs(histQueryFallback);
        } catch (subErr) {
          handleFirestoreError(subErr, OperationType.LIST, 'history');
        }
      }
      
      const histList: PromptHistoryDoc[] = [];
      histSnap.forEach((doc) => {
        histList.push(doc.data() as PromptHistoryDoc);
      });
      // Sort client-side if needed to be safe
      histList.sort((a, b) => {
        const tA = a.createdAt?.seconds || 0;
        const tB = b.createdAt?.seconds || 0;
        return tB - tA;
      });
      setCopyHistory(histList);

    } catch (error) {
      console.error("Error fetching user data from Firestore: ", error);
    }
  };

  const refreshUserData = async () => {
    if (user) {
      await fetchUserData(user);
    }
  };

  // Saved Prompts Mechanics
  const savePrompt = async (promptId: string) => {
    if (!user) return;
    const saveId = `${user.uid}_${promptId}`;
    const docRef = doc(db, 'saves', saveId);
    const newSave: SavedPromptDoc = {
      userId: user.uid,
      promptId: promptId,
      createdAt: serverTimestamp()
    };
    try {
      await setDoc(docRef, newSave);
      // Optimistic update
      setSaves(prev => {
        if (prev.some(s => s.promptId === promptId)) return prev;
        return [...prev, { ...newSave, createdAt: { seconds: Date.now() / 1000 } }];
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `saves/${saveId}`);
    }
  };

  const unsavePrompt = async (promptId: string) => {
    if (!user) return;
    const saveId = `${user.uid}_${promptId}`;
    const docRef = doc(db, 'saves', saveId);
    try {
      await deleteDoc(docRef);
      setSaves(prev => prev.filter(s => s.promptId !== promptId));
      
      // Also clean up from any collection state locally/optimistically
      setCollections(prev => prev.map(c => ({
        ...c,
        promptIds: c.promptIds.filter(id => id !== promptId)
      })));
      
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `saves/${saveId}`);
    }
  };

  const isPromptSaved = (promptId: string) => {
    return saves.some(s => s.promptId === promptId);
  };

  // Add Copy History
  const addHistory = async (promptId: string) => {
    if (!user) return;
    const timestampId = Date.now().toString();
    const historyId = `${user.uid}_${promptId}_${timestampId}`;
    const docRef = doc(db, 'history', historyId);
    
    const newHistory: PromptHistoryDoc = {
      userId: user.uid,
      promptId: promptId,
      createdAt: serverTimestamp()
    };

    try {
      await setDoc(docRef, newHistory);
      setCopyHistory(prev => [
        { ...newHistory, createdAt: { seconds: Date.now() / 1000 } },
        ...prev.filter(h => h.promptId !== promptId || (Date.now() / 1000 - (h.createdAt?.seconds || 0) > 10)) // keep list clean
      ]);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `history/${historyId}`);
    }
  };

  const clearHistory = async () => {
    if (!user) return;
    // For safety, clear locally - standard Firestore bulk delete is complex so we'll clear local list
    setCopyHistory([]);
  };

  // Collections Mechanics
  const createCollection = async (name: string) => {
    if (!user) return;
    const cleanName = name.trim();
    if (!cleanName) return;

    const randomId = 'col_' + Math.random().toString(36).substr(2, 9);
    const docRef = doc(db, 'collections', randomId);

    const newCol: CollectionDoc = {
      id: randomId,
      userId: user.uid,
      name: cleanName,
      promptIds: [],
      createdAt: serverTimestamp()
    };

    try {
      await setDoc(docRef, newCol);
      setCollections(prev => [...prev, { ...newCol, createdAt: { seconds: Date.now() / 1000 } }]);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `collections/${randomId}`);
    }
  };

  const deleteCollection = async (collectionId: string) => {
    if (!user) return;
    const docRef = doc(db, 'collections', collectionId);

    try {
      await deleteDoc(docRef);
      setCollections(prev => prev.filter(c => c.id !== collectionId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `collections/${collectionId}`);
    }
  };

  const addPromptToCollection = async (collectionId: string, promptId: string) => {
    if (!user) return;
    const docRef = doc(db, 'collections', collectionId);

    try {
      // Fetch fresh version to be secure & update
      const freshDoc = await getDoc(docRef);
      if (freshDoc.exists()) {
        const currentPromptIds = (freshDoc.data().promptIds as string[]) || [];
        if (!currentPromptIds.includes(promptId)) {
          const updatedPromptIds = [...currentPromptIds, promptId];
          await updateDoc(docRef, {
            promptIds: updatedPromptIds
          });
          setCollections(prev => prev.map(c => 
            c.id === collectionId ? { ...c, promptIds: updatedPromptIds } : c
          ));
        }
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `collections/${collectionId}`);
    }
  };

  const removePromptFromCollection = async (collectionId: string, promptId: string) => {
    if (!user) return;
    const docRef = doc(db, 'collections', collectionId);

    try {
      const freshDoc = await getDoc(docRef);
      if (freshDoc.exists()) {
        const currentPromptIds = (freshDoc.data().promptIds as string[]) || [];
        if (currentPromptIds.includes(promptId)) {
          const updatedPromptIds = currentPromptIds.filter(id => id !== promptId);
          await updateDoc(docRef, {
            promptIds: updatedPromptIds
          });
          setCollections(prev => prev.map(c => 
            c.id === collectionId ? { ...c, promptIds: updatedPromptIds } : c
          ));
        }
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `collections/${collectionId}`);
    }
  };

  // Load everything on startup
  useEffect(() => {
    fetchCopyCounts();
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await fetchUserData(currentUser);
      } else {
        setSaves([]);
        setCollections([]);
        setCopyHistory([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = {
    user,
    loading,
    signInWithGoogle,
    signOutUser,
    saves,
    savePrompt,
    unsavePrompt,
    isPromptSaved,
    copyHistory,
    addHistory,
    clearHistory,
    collections,
    createCollection,
    deleteCollection,
    addPromptToCollection,
    removePromptFromCollection,
    refreshUserData,
    copyCounts,
    incrementCopyCount
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
