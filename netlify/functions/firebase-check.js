const admin = require("firebase-admin");

exports.handler = async () => {
  try {
    const serviceAccount = JSON.parse(
      process.env.FIREBASE_SERVICE_ACCOUNT
    );

    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      });
    }

    await admin.auth().listUsers(1);

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "Firebase Admin connected successfully."
      })
    };
  } catch (error) {
    console.error("Firebase connection error:", error.message);

    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        message: "Firebase connection failed. Check the server configuration."
      })
    };
  }
};
