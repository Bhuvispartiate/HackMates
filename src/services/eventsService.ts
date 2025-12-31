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

export interface Event {
  id: string;
  name: string;
  organizingBody: string;
  mode: 'Online' | 'Offline' | 'Hybrid';
  date: string;
  eligibility: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  category: string;
  description: string;
  registrationDeadline: string;
  prizes?: string;
  highlighted?: boolean;
  registrationFee?: number;
}

// Fetch all events ordered by date
export const getEvents = async (): Promise<Event[]> => {
  try {
    const eventsQuery = query(collection(db, 'events'), orderBy('date', 'desc'));
    const snapshot = await getDocs(eventsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event));
  } catch (error) {
    console.error('Error fetching events:', error);
    throw error;
  }
};

// Fetch events with status="upcoming"
export const getUpcomingEvents = async (): Promise<Event[]> => {
  try {
    const upcomingQuery = query(
      collection(db, 'events'),
      where('status', '==', 'upcoming'),
      orderBy('date', 'asc')
    );
    const snapshot = await getDocs(upcomingQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event));
  } catch (error) {
    console.error('Error fetching upcoming events:', error);
    throw error;
  }
};

// Fetch highlighted events
export const getHighlightedEvents = async (): Promise<Event[]> => {
  try {
    const highlightedQuery = query(
      collection(db, 'events'),
      where('highlighted', '==', true),
      orderBy('date', 'desc')
    );
    const snapshot = await getDocs(highlightedQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event));
  } catch (error) {
    console.error('Error fetching highlighted events:', error);
    throw error;
  }
};

// Fetch single event by ID
export const getEventById = async (eventId: string): Promise<Event | null> => {
  try {
    const docRef = doc(db, 'events', eventId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Event;
    }
    return null;
  } catch (error) {
    console.error('Error fetching event:', error);
    throw error;
  }
};

// Admin: Create event
export const createEvent = async (eventData: Omit<Event, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'events'), eventData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating event:', error);
    throw error;
  }
};

// Admin: Update event
export const updateEvent = async (eventId: string, eventData: Partial<Event>): Promise<void> => {
  try {
    const docRef = doc(db, 'events', eventId);
    await updateDoc(docRef, eventData);
  } catch (error) {
    console.error('Error updating event:', error);
    throw error;
  }
};

// Admin: Delete event
export const deleteEvent = async (eventId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'events', eventId));
  } catch (error) {
    console.error('Error deleting event:', error);
    throw error;
  }
};

// Admin: Toggle highlighted status
export const toggleHighlighted = async (eventId: string, highlighted: boolean): Promise<void> => {
  try {
    const docRef = doc(db, 'events', eventId);
    await updateDoc(docRef, { highlighted });
  } catch (error) {
    console.error('Error toggling highlighted:', error);
    throw error;
  }
};
