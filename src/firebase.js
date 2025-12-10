import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyC_ShnSjJHiDf9I2i2jOC_WmyHLJD6dfgg",
    authDomain: "mini-recipes.firebaseapp.com",
    projectId: "mini-recipes",
    storageBucket: "mini-recipes.firebasestorage.app",
    messagingSenderId: "956882759428",
    appId: "1:956882759428:web:1c1b312be2804259fbea51"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
