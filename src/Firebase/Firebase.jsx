import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// const firebaseConfig = {
//   apiKey: "AIzaSyButCjCTOm2kHEcyh1iaxjgS7E2TgWB7VA",
//   authDomain: "fintech-7bcd6.firebaseapp.com",
//   projectId: "fintech-7bcd6",
//   storageBucket: "fintech-7bcd6.appspot.com",
//   messagingSenderId: "789154463939",
//   appId: "1:789154463939:web:4fde8511e980ab200b2276",
//   measurementId: "G-5QCX8QR7Q4",
// };

// const firebaseConfig = {
//   apiKey: "AIzaSyCKHZ4TP_4XmxgTdvR2Vmg7DRtTH3QQ9-8",
//   authDomain: "unichat-50795.firebaseapp.com",
//   projectId: "unichat-50795",
//   storageBucket: "unichat-50795.appspot.com",
//   messagingSenderId: "747145279008",
//   appId: "1:747145279008:web:4ad2f04c484851d453ee45",
// };
const firebaseConfig = {
  apiKey: "AIzaSyBAQhhWnWRJ4npIQm_yMfVf-i2Tm4NlKK4",
  authDomain: "heritage-trust-3fefa.firebaseapp.com",
  projectId: "heritage-trust-3fefa",
  storageBucket: "heritage-trust-3fefa.firebasestorage.app",
  messagingSenderId: "2039236408",
  appId: "1:2039236408:web:4fabcdc7b33aee048463cd",
  measurementId: "G-2EPJN0HDY7",
};
// const firebaseConfig = {
//   apiKey: "AIzaSyCusPxYps1c8qQFyJ0ujAVLFw4beSaEBuM",
//   authDomain: "tuistsfinance.firebaseapp.com",
//   projectId: "tuistsfinance",
//   storageBucket: "tuistsfinance.appspot.com",
//   messagingSenderId: "186871645536",
//   appId: "1:186871645536:web:ef0908414c747959ee8a05",
// };

const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth();
export const db = getFirestore(app);
export const storage = getStorage(app);
