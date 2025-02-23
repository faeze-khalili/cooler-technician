import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-messaging-id",
  appId: "your-app-id"
};

// 🔥 راه‌اندازی Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 📌 فعال کردن reCAPTCHA برای جلوگیری از سوءاستفاده
const setupRecaptcha = () => {
  window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
    size: "invisible",
    callback: () => console.log("reCAPTCHA Verified ✅"),
  });
};

export { auth, setupRecaptcha, signInWithPhoneNumber };
