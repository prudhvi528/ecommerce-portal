// Replace the config below with your Firebase project's config
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDWc74EOKDVdPAG2NwupNC6a39b0jdyHZ0",
  authDomain: "ecommerce-portal-df91a.firebaseapp.com",
  projectId: "ecommerce-portal-df91a",
  storageBucket: "ecommerce-portal-df91a.firebasestorage.app",
  messagingSenderId: "1061126103100",
  appId: "1:1061126103100:web:bb833b796a2539ab2da339"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
