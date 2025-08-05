import admin from "../../lib/firebaseAdmin"; // Make sure this file exists and uses `firebase-admin`

export async function POST(req) {
  const body = await req.json();
  const { token } = body;

  if (!token) {
    return new Response(JSON.stringify({ error: "Missing token" }), { status: 400 });
  }

  const message = {
  token,
  notification: {
    title: "🎉 Welcome!",
    body: "Thanks for joining our app!",
    image: "https://firebasestorage.googleapis.com/v0/b/chatgpt-files/o/welcome-banner.jpg?alt=media"
  },
  data: {
    click_action: "FLUTTER_NOTIFICATION_CLICK",
    screen: "WelcomeScreen"
  }
};


  

  try {
    const response = await admin.messaging().send(message);
    return new Response(JSON.stringify({ success: true, response }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}
