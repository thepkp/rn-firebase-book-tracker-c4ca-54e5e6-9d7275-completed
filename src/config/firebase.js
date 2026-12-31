import { initializeApp } from 'firebase/app';

import {
  getFirestore,
  connectFirestoreEmulator
} from 'firebase/firestore';

import {
  initializeAuth,
  getReactNativePersistence,
  connectAuthEmulator
} from 'firebase/auth';

import AsyncStorage from '@react-native-async-storage/async-storage';

const DROPLET_IP = '<DROPLET_IP>';

const firebaseConfig = {
  apiKey: 'demo-key',
  authDomain: 'demo-project.firebaseapp.com',
  projectId: 'demo-project',
  storageBucket: 'demo-project.appspot.com',
  messagingSenderId: '000000000000',
  appId: '1:000000000000:web:0000000000000000'
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

connectFirestoreEmulator(db, DROPLET_IP, 8080);

connectAuthEmulator(auth, `http://${DROPLET_IP}:9099`);

export { db, auth };