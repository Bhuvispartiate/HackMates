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
  orderBy,
  increment
} from 'firebase/firestore';
import { db } from './firebase';

export interface Task {
  id: string;
  date: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  postedBy: string;
  deadline: string;
  submissions: number;
}

export interface Submission {
  id: string;
  taskId: string;
  taskTitle: string;
  submittedOn: string;
  teamMembers: string[];
  status: 'pending' | 'approved' | 'rejected';
  score?: number;
  fileURL: string;
}

// Fetch all tasks ordered by date descending
export const getTasks = async (): Promise<Task[]> => {
  try {
    const tasksQuery = query(collection(db, 'tasks'), orderBy('date', 'desc'));
    const snapshot = await getDocs(tasksQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
  } catch (error) {
    console.error('Error fetching tasks:', error);
    throw error;
  }
};

// Fetch single task by ID
export const getTaskById = async (taskId: string): Promise<Task | null> => {
  try {
    const docRef = doc(db, 'tasks', taskId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Task;
    }
    return null;
  } catch (error) {
    console.error('Error fetching task:', error);
    throw error;
  }
};

// Admin: Create new task
export const createTask = async (taskData: Omit<Task, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'tasks'), taskData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating task:', error);
    throw error;
  }
};

// Admin: Update task
export const updateTask = async (taskId: string, taskData: Partial<Task>): Promise<void> => {
  try {
    const docRef = doc(db, 'tasks', taskId);
    await updateDoc(docRef, taskData);
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  }
};

// Admin: Delete task
export const deleteTask = async (taskId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'tasks', taskId));
  } catch (error) {
    console.error('Error deleting task:', error);
    throw error;
  }
};

// Fetch all submissions or for specific task
export const getSubmissions = async (taskId?: string): Promise<Submission[]> => {
  try {
    let submissionsQuery;
    if (taskId) {
      submissionsQuery = query(
        collection(db, 'submissions'),
        where('taskId', '==', taskId),
        orderBy('submittedOn', 'desc')
      );
    } else {
      submissionsQuery = query(
        collection(db, 'submissions'),
        orderBy('submittedOn', 'desc')
      );
    }
    const snapshot = await getDocs(submissionsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Submission));
  } catch (error) {
    console.error('Error fetching submissions:', error);
    throw error;
  }
};

// Fetch user's submissions
export const getSubmissionsByUser = async (userId: string): Promise<Submission[]> => {
  try {
    const submissionsQuery = query(
      collection(db, 'submissions'),
      where('teamMembers', 'array-contains', userId),
      orderBy('submittedOn', 'desc')
    );
    const snapshot = await getDocs(submissionsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Submission));
  } catch (error) {
    console.error('Error fetching user submissions:', error);
    throw error;
  }
};

// Member: Submit task solution
export const createSubmission = async (submissionData: Omit<Submission, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'submissions'), submissionData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating submission:', error);
    throw error;
  }
};

// Admin: Update submission (status, score)
export const updateSubmission = async (submissionId: string, updates: Partial<Submission>): Promise<void> => {
  try {
    const docRef = doc(db, 'submissions', submissionId);
    await updateDoc(docRef, updates);
  } catch (error) {
    console.error('Error updating submission:', error);
    throw error;
  }
};

// Increment task submission count
export const incrementTaskSubmissions = async (taskId: string): Promise<void> => {
  try {
    const docRef = doc(db, 'tasks', taskId);
    await updateDoc(docRef, {
      submissions: increment(1)
    });
  } catch (error) {
    console.error('Error incrementing submissions:', error);
    throw error;
  }
};
