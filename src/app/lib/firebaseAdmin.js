import admin from "firebase-admin";
import serviceAccount from "./service-account-key"; // update path if needed

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export default admin;
