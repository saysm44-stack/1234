const defaultFirebaseConfig = {
  apiKey: "AIzaSyCkyFJr_G0a5aV-R3XtMTfLMROT1lIy7j8",
  authDomain: "saasmo1.firebaseapp.com",
  projectId: "saasmo1",
  databaseURL: "",
  storageBucket: "saasmo1.firebasestorage.app",
  messagingSenderId: "658626989554",
  appId: "1:658626989554:web:cecea1988d6c36839a6f6b",
  measurementId: "G-Y807TP3031"
};

let savedFirebaseConfig = {};
try {
  savedFirebaseConfig = JSON.parse(localStorage.getItem("constructo-firebase-config") || "{}");
  if (savedFirebaseConfig?.projectId === "saas-937e3") {
    localStorage.removeItem("constructo-firebase-config");
    savedFirebaseConfig = {};
  }
} catch {
  savedFirebaseConfig = {};
}

function cleanFirebaseConfig(config) {
  return Object.fromEntries(
    Object.entries(config || {}).map(([key, value]) => {
      const normalized = typeof value === "string" ? value.trim() : value;
      const unresolvedViteValue =
        typeof normalized === "string" &&
        /^%VITE_[A-Z0-9_]+%$/.test(normalized);
      return [key, unresolvedViteValue ? "" : normalized];
    })
      .filter(([, value]) => value !== "")
  );
}

window.CONSTRUCTO_FIREBASE_CONFIG = {
  ...defaultFirebaseConfig,
  ...cleanFirebaseConfig(window.__FIREBASE_CONFIG__),
  ...cleanFirebaseConfig(savedFirebaseConfig)
};
