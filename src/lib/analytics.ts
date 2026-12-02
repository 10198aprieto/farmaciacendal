// Configuración web de Firebase: estos valores son públicos por diseño.
const firebaseConfig = {
  apiKey: "AIzaSyAvJBHjI7zJUVa6tCB7mVDawE-SAMW-hyw",
  authDomain: "farmacia-cendal.firebaseapp.com",
  projectId: "farmacia-cendal",
  storageBucket: "farmacia-cendal.firebasestorage.app",
  messagingSenderId: "383381733904",
  appId: "1:383381733904:web:a8e73043c931d7c6b30095",
  measurementId: "G-74RPKQD9PL",
};

let started = false;
export async function startAnalytics() {
  if (started || typeof window === "undefined") return;
  started = true;
  const [{ initializeApp }, { getAnalytics, isSupported }] = await Promise.all([
    import("firebase/app"),
    import("firebase/analytics"),
  ]);
  if (!(await isSupported())) return;
  getAnalytics(initializeApp(firebaseConfig));
}
