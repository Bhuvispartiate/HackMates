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
  increment,
  arrayUnion
} from 'firebase/firestore';
import { db } from './firebase';

export interface Comment {
  id: string;
  authorName: string;
  authorAvatar?: string;
  timestamp: string;
  content: string;
  likes: number;
}

export interface Project {
  id: string;
  title: string;
  teamName: string;
  members: string[];
  summary: string;
  techStack: string[];
  badges: string[];
  problemStatement: string;
  links: {
    github?: string;
    live?: string;
  };
  likes: number;
  comments: Comment[];
  featured?: boolean;
}

// Fetch all projects ordered by date
export const getProjects = async (): Promise<Project[]> => {
  try {
    const projectsQuery = query(collection(db, 'projects'), orderBy('id', 'desc'));
    const snapshot = await getDocs(projectsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
};

// Fetch projects where featured=true
export const getFeaturedProjects = async (): Promise<Project[]> => {
  try {
    const featuredQuery = query(
      collection(db, 'projects'),
      where('featured', '==', true)
    );
    const snapshot = await getDocs(featuredQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
  } catch (error) {
    console.error('Error fetching featured projects:', error);
    throw error;
  }
};

// Fetch single project by ID
export const getProjectById = async (projectId: string): Promise<Project | null> => {
  try {
    const docRef = doc(db, 'projects', projectId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Project;
    }
    return null;
  } catch (error) {
    console.error('Error fetching project:', error);
    throw error;
  }
};

// Member: Create new project
export const createProject = async (projectData: Omit<Project, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'projects'), projectData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating project:', error);
    throw error;
  }
};

// Admin/Owner: Update project
export const updateProject = async (projectId: string, projectData: Partial<Project>): Promise<void> => {
  try {
    const docRef = doc(db, 'projects', projectId);
    await updateDoc(docRef, projectData);
  } catch (error) {
    console.error('Error updating project:', error);
    throw error;
  }
};

// Admin: Delete project
export const deleteProject = async (projectId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    console.error('Error deleting project:', error);
    throw error;
  }
};

// Admin: Toggle featured status
export const toggleFeatured = async (projectId: string, featured: boolean): Promise<void> => {
  try {
    const docRef = doc(db, 'projects', projectId);
    await updateDoc(docRef, { featured });
  } catch (error) {
    console.error('Error toggling featured:', error);
    throw error;
  }
};

// Increment likes
export const likeProject = async (projectId: string): Promise<void> => {
  try {
    const docRef = doc(db, 'projects', projectId);
    await updateDoc(docRef, {
      likes: increment(1)
    });
  } catch (error) {
    console.error('Error liking project:', error);
    throw error;
  }
};

// Add comment to project
export const addComment = async (projectId: string, commentData: Comment): Promise<void> => {
  try {
    const docRef = doc(db, 'projects', projectId);
    await updateDoc(docRef, {
      comments: arrayUnion(commentData)
    });
  } catch (error) {
    console.error('Error adding comment:', error);
    throw error;
  }
};
