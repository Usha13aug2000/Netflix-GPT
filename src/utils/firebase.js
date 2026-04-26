import { getAuth } from "firebase/auth";

import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: "AIzaSyD3ixz8Qn7eUWMuEG_js1P-oU68be0cIVo",
  authDomain: "gpt-netflix-10bd9.firebaseapp.com",
  projectId: "gpt-netflix-10bd9",
  storageBucket: "gpt-netflix-10bd9.firebasestorage.app",
  messagingSenderId: "501560659542",
  appId: "1:501560659542:web:15bea16220ab701df5b5f7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
