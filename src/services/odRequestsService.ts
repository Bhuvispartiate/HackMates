import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy
} from 'firebase/firestore';
import { db } from './firebase';

export interface ODRequest {
  id: string;
  userId: string;
  eventName: string;
  eventDate: string;
  submittedOn: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string;
  rejectionReason?: string;
}

// Admin: Fetch all OD requests
export const getODRequests = async (): Promise<ODRequest[]> => {
  try {
    const requestsQuery = query(
      collection(db, 'odRequests'),
      orderBy('submittedOn', 'desc')
    );
    const snapshot = await getDocs(requestsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ODRequest));
  } catch (error) {
    console.error('Error fetching OD requests:', error);
    throw error;
  }
};

// Fetch user's OD requests
export const getODRequestsByUser = async (userId: string): Promise<ODRequest[]> => {
  try {
    const userRequestsQuery = query(
      collection(db, 'odRequests'),
      where('userId', '==', userId),
      orderBy('submittedOn', 'desc')
    );
    const snapshot = await getDocs(userRequestsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ODRequest));
  } catch (error) {
    console.error('Error fetching user OD requests:', error);
    throw error;
  }
};

// Fetch single OD request by ID
export const getODRequestById = async (requestId: string): Promise<ODRequest | null> => {
  try {
    const docRef = doc(db, 'odRequests', requestId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as ODRequest;
    }
    return null;
  } catch (error) {
    console.error('Error fetching OD request:', error);
    throw error;
  }
};

// Member: Create OD request
export const createODRequest = async (requestData: Omit<ODRequest, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'odRequests'), requestData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating OD request:', error);
    throw error;
  }
};

// Admin: Approve OD request
export const approveODRequest = async (requestId: string, approvedBy: string): Promise<void> => {
  try {
    const docRef = doc(db, 'odRequests', requestId);
    await updateDoc(docRef, {
      status: 'approved',
      approvedBy
    });
  } catch (error) {
    console.error('Error approving OD request:', error);
    throw error;
  }
};

// Admin: Reject OD request with reason
export const rejectODRequest = async (requestId: string, rejectedBy: string, reason: string): Promise<void> => {
  try {
    const docRef = doc(db, 'odRequests', requestId);
    await updateDoc(docRef, {
      status: 'rejected',
      approvedBy: rejectedBy,
      rejectionReason: reason
    });
  } catch (error) {
    console.error('Error rejecting OD request:', error);
    throw error;
  }
};

// Admin: Fetch requests with status="pending"
export const getPendingRequests = async (): Promise<ODRequest[]> => {
  try {
    const pendingQuery = query(
      collection(db, 'odRequests'),
      where('status', '==', 'pending'),
      orderBy('submittedOn', 'desc')
    );
    const snapshot = await getDocs(pendingQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ODRequest));
  } catch (error) {
    console.error('Error fetching pending requests:', error);
    throw error;
  }
};
