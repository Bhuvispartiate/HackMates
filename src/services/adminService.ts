import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';

export interface Admin {
  userId: string;
  email: string;
  name: string;
  role: 'super_admin' | 'moderator';
}

// Check if userId exists in admins collection
export const checkIsAdmin = async (userId: string): Promise<boolean> => {
  try {
    const docRef = doc(db, 'admins', userId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists();
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
};

// Get admin role for user
export const getAdminRole = async (userId: string): Promise<string | null> => {
  try {
    const docRef = doc(db, 'admins', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const adminData = docSnap.data() as Admin;
      return adminData.role;
    }
    return null;
  } catch (error) {
    console.error('Error fetching admin role:', error);
    return null;
  }
};
