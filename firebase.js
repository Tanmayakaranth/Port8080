//User authentication purposes

const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json"); // Firebase credentials

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const auth = admin.auth();
module.exports = auth;
