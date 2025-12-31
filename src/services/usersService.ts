import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  getDocs,
  query,
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from './firebase';

export interface DailyStreak {
  currentStreak: number;
  longestStreak: number;
  lastSubmissionDate: string;
  totalSubmissions: number;
  canSubmitToday: boolean;
}

export interface UserStreak {
  currentStreak: number;
  lastPostDate: string;
  canPostThisWeek: boolean;
  nextPostDate: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  department: string;
  registerNumber: string;
  profileImage?: string;
  dailyStreak: DailyStreak;
  userStreak: UserStreak;
  techStack: string[];
  score?: number;
  badges?: string[];
}

// Fetch user profile
export const getUserById = async (userId: string): Promise<User | null> => {
  try {
    const docRef = doc(db, 'users', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as User;
    }
    return null;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};

// Create user profile on signup
export const createUser = async (userId: string, userData: Omit<User, 'id'>): Promise<void> => {
  try {
    await setDoc(doc(db, 'users', userId), userData);
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

// Update user profile
export const updateUser = async (userId: string, userData: Partial<User>): Promise<void> => {
  try {
    const docRef = doc(db, 'users', userId);
    await updateDoc(docRef, userData);
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

// Update daily streak data
export const updateDailyStreak = async (userId: string, streakData: Partial<DailyStreak>): Promise<void> => {
  try {
    const docRef = doc(db, 'users', userId);
    await updateDoc(docRef, {
      dailyStreak: streakData
    });
  } catch (error) {
    console.error('Error updating daily streak:', error);
    throw error;
  }
};

// Update project streak data
export const updateUserStreak = async (userId: string, streakData: Partial<UserStreak>): Promise<void> => {
  try {
    const docRef = doc(db, 'users', userId);
    await updateDoc(docRef, {
      userStreak: streakData
    });
  } catch (error) {
    console.error('Error updating user streak:', error);
    throw error;
  }
};

// Fetch top users by score (leaderboard)
export const getUserLeaderboard = async (limitCount: number = 20): Promise<User[]> => {
  try {
    const leaderboardQuery = query(
      collection(db, 'users'),
      orderBy('score', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(leaderboardQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    throw error;
  }
};
