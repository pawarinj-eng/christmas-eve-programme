import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, signInAnonymously, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getDatabase, ref, set, onValue, query, orderByChild, limitToLast } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js?v=20261210-firebase2";

const configured = firebaseConfig.apiKey && !firebaseConfig.apiKey.includes("PASTE_") &&
  firebaseConfig.projectId && !firebaseConfig.projectId.includes("PASTE_") &&
  firebaseConfig.databaseURL && !firebaseConfig.databaseURL.includes("PASTE_") &&
  firebaseConfig.appId && !firebaseConfig.appId.includes("PASTE_");

const emitStatus = status => {
  window.christmasFirebaseStatus = status;
  document.dispatchEvent(new CustomEvent("christmas-db-status", { detail: { status } }));
};
const emitRows = rows => document.dispatchEvent(new CustomEvent("christmas-top10-update", { detail: { rows } }));

if (!configured) {
  emitStatus("not-configured");
  window.christmasLeaderboard = { isReady: () => false, submit: async () => { throw new Error("Firebase is not configured"); }, newRound: async () => {} };
} else {
  try {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getDatabase(app);
    // Wait for Firebase to restore any previous browser session, then issue a fresh
    // anonymous UID for this page visit. Each UID can submit only one score record.
    let authPromise = new Promise((resolve, reject) => {
      let unsubscribe = () => {};
      unsubscribe = onAuthStateChanged(auth, async existingUser => {
        unsubscribe();
        try {
          if (existingUser) await signOut(auth);
          const credential = await signInAnonymously(auth);
          resolve(credential.user);
        } catch (error) { reject(error); }
      }, reject);
    });
    authPromise.catch(error => { console.error("Firebase anonymous sign-in failed:", error); emitStatus("error"); });

    const topQuery = query(ref(db, "scores"), orderByChild("score"), limitToLast(10));
    onValue(topQuery, snapshot => {
      const rows = [];
      snapshot.forEach(child => { rows.push(child.val()); });
      rows.sort((a,b) => Number(b.score) - Number(a.score) || Number(a.createdAt || 0) - Number(b.createdAt || 0));
      emitRows(rows.slice(0,10));
      emitStatus("connected");
    }, error => {
      console.error("Firebase leaderboard read failed:", error);
      emitStatus("error");
    });

    window.christmasLeaderboard = {
      isReady: () => !!auth.currentUser,
      submit: async (name, score) => {
        await authPromise;
        const user = auth.currentUser;
        if (!user) throw new Error("Anonymous user is not signed in");
        const safeScore = Math.max(0, Math.min(1000, Math.floor(Number(score) || 0)));
        const safeName = String(name || "Guest").replace(/[<>]/g, "").trim().slice(0,18) || "Guest";
        await set(ref(db, `scores/${user.uid}`), {
          uid: user.uid, name: safeName, score: safeScore, createdAt: Date.now()
        });
      },
      newRound: async () => {
        await authPromise;
        await signOut(auth);
        const credential = await signInAnonymously(auth);
        authPromise = Promise.resolve(credential.user);
      }
    };
    await authPromise;
    emitStatus("connected");
  } catch (error) {
    console.error("Firebase initialization failed:", error);
    emitStatus("error");
    window.christmasLeaderboard = { isReady: () => false, submit: async () => { throw error; }, newRound: async () => {} };
  }
}
