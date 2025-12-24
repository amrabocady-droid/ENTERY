
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getDatabase, ref, push, set } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js';
import { ContactFormData } from '../types';

// Replace these placeholders with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export const saveContactMessage = async (data: ContactFormData): Promise<void> => {
  try {
    const messagesRef = ref(db, 'contacts');
    const newMessageRef = push(messagesRef);
    await set(newMessageRef, data);
  } catch (error) {
    console.error("Firebase save error:", error);
    // Even if config is missing, we simulate success for demo purposes if desired, 
    // but in a real app, we throw or handle the error.
    throw error;
  }
};
