
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyBqRBX240c_gxM1_P47IgBn0aSivX_pApk",
  authDomain: "listo-hub.firebaseapp.com",
  projectId: "listo-hub",
  storageBucket: "listo-hub.firebasestorage.app",
  messagingSenderId: "99714385130",
  appId: "1:99714385130:web:8cb05c7a4714907f14c393"

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
