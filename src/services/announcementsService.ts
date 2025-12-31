import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy
} from 'firebase/firestore';
import { db } from './firebase';

export interface Announcement {
  id: string;
  clubLogo: string;
  clubName: string;
  authorName: string;
  authorRole: 'lead' | 'organizer';
  timestamp: string;
  content: string;
  badge?: 'important' | 'event' | 'result';
  badgeText?: string;
  isPinned: boolean;
  reactions: {
    acknowledged: number;
    interested: number;
  };
}

// Fetch all announcements ordered by timestamp
export const getAnnouncements = async (): Promise<Announcement[]> => {
  try {
    const announcementsQuery = query(
      collection(db, 'announcements'),
      orderBy('timestamp', 'desc')
    );
    const snapshot = await getDocs(announcementsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Announcement));
  } catch (error) {
    console.error('Error fetching announcements:', error);
    throw error;
  }
};

// Fetch pinned announcements
export const getPinnedAnnouncements = async (): Promise<Announcement[]> => {
  try {
    const pinnedQuery = query(
      collection(db, 'announcements'),
      where('isPinned', '==', true),
      orderBy('timestamp', 'desc')
    );
    const snapshot = await getDocs(pinnedQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Announcement));
  } catch (error) {
    console.error('Error fetching pinned announcements:', error);
    throw error;
  }
};

// Fetch single announcement by ID
export const getAnnouncementById = async (announcementId: string): Promise<Announcement | null> => {
  try {
    const docRef = doc(db, 'announcements', announcementId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Announcement;
    }
    return null;
  } catch (error) {
    console.error('Error fetching announcement:', error);
    throw error;
  }
};

// Admin: Create announcement
export const createAnnouncement = async (announcementData: Omit<Announcement, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'announcements'), announcementData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating announcement:', error);
    throw error;
  }
};

// Admin: Update announcement
export const updateAnnouncement = async (announcementId: string, announcementData: Partial<Announcement>): Promise<void> => {
  try {
    const docRef = doc(db, 'announcements', announcementId);
    await updateDoc(docRef, announcementData);
  } catch (error) {
    console.error('Error updating announcement:', error);
    throw error;
  }
};

// Admin: Delete announcement
export const deleteAnnouncement = async (announcementId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'announcements', announcementId));
  } catch (error) {
    console.error('Error deleting announcement:', error);
    throw error;
  }
};

// Admin: Toggle pin status
export const togglePin = async (announcementId: string, isPinned: boolean): Promise<void> => {
  try {
    const docRef = doc(db, 'announcements', announcementId);
    await updateDoc(docRef, { isPinned });
  } catch (error) {
    console.error('Error toggling pin:', error);
    throw error;
  }
};

// Update reaction counts
export const updateReactions = async (announcementId: string, reactions: { acknowledged: number; interested: number }): Promise<void> => {
  try {
    const docRef = doc(db, 'announcements', announcementId);
    await updateDoc(docRef, { reactions });
  } catch (error) {
    console.error('Error updating reactions:', error);
    throw error;
  }
};
