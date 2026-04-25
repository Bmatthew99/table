// Fill in your config from Firebase Console -> Project Settings.
// While these values are placeholders the app will still run on the local
// (localStorage) backend selected in src/data/ordersService.js.

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};

const isConfigured = Object.values(firebaseConfig).every(Boolean);

export const app = isConfigured ? initializeApp(firebaseConfig) : null;
export const db = app ? getFirestore(app) : null;
