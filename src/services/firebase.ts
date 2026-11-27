import { Platform } from 'react-native';

// Firebase Project Configuration for Neuroviax AI
export const firebaseConfig = {
  apiKey: 'AIzaSyBx2KHDClj_zqe3AD6PbdYjHHdxd0CpkQc',
  authDomain: 'neuroviax-app.firebaseapp.com',
  projectId: 'neuroviax-app',
  storageBucket: 'neuroviax-app.firebasestorage.app',
  messagingSenderId: '87683943032',
  appId: '1:87683943032:android:a1f8a84066bb0fc1d6fb8d',
  webClientId: '87683943032-qloquspiaa5umhtckf5t1bfbqtihlhii.apps.googleusercontent.com',
};

export const isFirebaseConfigured = () => Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let firebaseLoadPromise: Promise<any> | null = null;

// Dynamically load Google Firebase official Web SDK in browser environment
export const loadFirebaseWebSdk = async (): Promise<any> => {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return null;
  if ((window as any).firebase?.auth) return (window as any).firebase;
  if (firebaseLoadPromise) return firebaseLoadPromise;

  firebaseLoadPromise = new Promise((resolve) => {
    try {
      const existing = document.getElementById('firebase-auth-script');
      if (existing) {
        if ((window as any).firebase?.auth) return resolve((window as any).firebase);
        existing.addEventListener('load', () => resolve((window as any).firebase));
        return;
      }

      const appScript = document.createElement('script');
      appScript.src = 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js';
      appScript.async = true;
      appScript.onload = () => {
        const authScript = document.createElement('script');
        authScript.id = 'firebase-auth-script';
        authScript.src = 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth-compat.js';
        authScript.async = true;
        authScript.onload = () => {
          const fb = (window as any).firebase;
          if (fb && !fb.apps?.length) {
            fb.initializeApp(firebaseConfig);
          }
          resolve(fb);
        };
        authScript.onerror = () => resolve(null);
        document.head.appendChild(authScript);
      };
      appScript.onerror = () => resolve(null);
      document.head.appendChild(appScript);
    } catch {
      resolve(null);
    }
  });

  return firebaseLoadPromise;
};

// Start background preloading in web browser only
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  setTimeout(() => {
    loadFirebaseWebSdk().catch(() => { });
  }, 100);
}

// Perform official Google Sign-In on Web or trigger Account Chooser fallback cleanly
export const signInWithGooglePopup = async (): Promise<{ email?: string; name?: string; idToken?: string }> => {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    throw new Error('Use in-app Google Account Chooser');
  }

  const fb = await loadFirebaseWebSdk();
  if (!fb?.auth) {
    throw new Error('Firebase Web SDK unavailable, using Google Account Chooser');
  }

  if (!fb.apps?.length) {
    fb.initializeApp(firebaseConfig);
  }

  const provider = new fb.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  try {
    const result = await fb.auth().signInWithPopup(provider);
    const user = result.user;
    const idToken = await user.getIdToken();
    const resolvedEmail = user.email || user.providerData?.[0]?.email;

    if (!resolvedEmail) {
      throw new Error('Google account email not returned');
    }

    return {
      email: resolvedEmail,
      name: user.displayName || resolvedEmail.split('@')[0],
      idToken,
    };
  } catch (err: any) {
    console.warn('Firebase official popup notice:', err?.code || err?.message);
    if (err?.code === 'auth/popup-closed-by-user' || err?.code === 'auth/cancelled-popup-request') {
      throw new Error('Google sign-in was closed by user');
    }
    throw err;
  }
};
