const { firebase } = require("./index");

const sendNotification = async (fcmToken, title, body, bullId, orderId) => {
  try {
    console.log("FCM Token:", fcmToken);
    const notificationPayload = {
      token: fcmToken,
      notification: {
        title: title,
        body: body,
      },
      data: {},
    };

    if (bullId) {
      notificationPayload.data.bullId = bullId.toString();
    }

    if (orderId) {
      notificationPayload.data.orderId = orderId.toString();
    }
    console.log("FCM Tokensss:", fcmToken);
    await firebase.messaging().send(notificationPayload);
    console.log("Notification sent successfully to", fcmToken, "for bull ID:", bullId, "and order ID:", orderId);
  } catch (error) {
    console.error("Error sending notification:", error);
  }
};

module.exports = { sendNotification };
