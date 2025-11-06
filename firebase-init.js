// Firebase Initialization (Compat SDK)
// Exposes auth and firestore via window.FirebaseServices

// Ensure Firebase CDN scripts are loaded before this file.
(function initFirebaseCompat() {
	if (window.FirebaseServices && window.FirebaseServices.app) return;
	if (typeof firebase === 'undefined') {
		console.error('Firebase CDN scripts not loaded.');
		return;
	}

	// Prefer values provided by window.ENV (loaded from env.js) so secrets/config
	// are not committed. Note: Firebase config is public, but we still keep it out of VCS.
	const E = (window.ENV || {});
	const firebaseConfig = {
		apiKey: "AIzaSyDzG7ALtTD4NKHwFDj-sWJCdWvSOL-UphU",
  authDomain: "chargekart-6b4b6.firebaseapp.com",
  projectId: "chargekart-6b4b6",
  storageBucket: "chargekart-6b4b6.firebasestorage.app",
  messagingSenderId: "142662338683",
  appId: "1:142662338683:web:05887bc5252eb756fffade",
  measurementId: "G-Q5XGRGDS5J"
	};

	// Basic validation to help during setup
	const missing = Object.entries(firebaseConfig)
		.filter(([, v]) => !v)
		.map(([k]) => k);
	if (missing.length) {
		console.error('Missing Firebase ENV keys:', missing.join(', '));
		return;
	}

	const app = firebase.initializeApp(firebaseConfig);
	let analytics = null;
	try { analytics = firebase.analytics ? firebase.analytics() : null; } catch (_) {}

	window.FirebaseServices = {
		app,
		auth: firebase.auth(),
		db: firebase.firestore(),
		analytics
	};
})();



