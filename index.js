require("dotenv").config();
// const admin =require ('firebase-admin')
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const User = require("./models/User.model.js");
// import {initializeApp, applicationDefault } from 'firebase-admin/app';
// import { getMessaging } from "firebase-admin/messaging";
const { DB_CONNECT, GOOGLE_APPLICATION_CREDENTIALS } = process.env;

const {sendNotification}=require("./firebase/notification")
// const serviceAccount = require(GOOGLE_APPLICATION_CREDENTIALS);

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount),
//   projectId: 'potion-for-creators',
// });;

const adminRouter = require("./routes/admin.routes.js");
const userRouter = require("./routes/user.routes.js");
const mainCategoryRouter = require("./routes/MainCategory.routes.js");
const categoryRouter = require("./routes/Category.routes.js");
const subCategoryRouter = require("./routes/Subcategory.routes.js");
const BranchRouter = require("./routes/Branch.routes.js");
const BranchHeadRouter = require("./routes/BranchHead.routes.js");
const DeliveryboyRouter = require("./routes/Deliveryboy.routes.js");
const getDataRouter = require("./routes/GetData.routes.js");
const getBullSemenRouter = require("./routes/BullSemen.routes.js");
const orderRouter = require("./routes/Order.routes");
const InventoryRouter = require("./routes/Inventory.routes");
const ServiceAreaRouter = require("./routes/ServiceArea.routes.js");
const StaffManagementRouter = require("./routes/StaffManagement.routes.js");
const BreedRouter = require("./routes/Breed.routes.js");
const BullRouter = require("./routes/Bull.routes.js");
const SemencenterRouter = require("./routes/Semencenter.routes.js");
const DistributionRouter = require("./routes/Distributioncenter.routes.js");
const Bullinsemencenter = require("./routes/Bullinsemencenter.routes.js");
const Breedinsemencenter = require("./routes/Breedinsemencenter.routes.js");
const Addtocart = require("./routes/AddToCart.routes.js");
const ReviewAndFeedback = require("./routes/ReviewAndFeedback.routes.js");
const UserAddress = require("./routes/userAddress.routes.js");
const Offers = require("./routes/Offer.routes.js");
const Banners = require("./routes/Banner.routes.js");

// app.use(express.json());
const app = express();
app.use(
  cors({
    origin: "*", // Replace with your client's origin
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"], // Add other HTTP methods as needed
    preflightContinue: true,
    credentials: true,
    allowedHeaders: ["Access-Control-Request-Method", "Access-Control-Request-Headers", "Access-Control-Allow-Methods", "Access-Control-Allow-Credentials", "Access-Control-Allow-Headers", "Access-Control-Allow-Origin", "Origin", "X-Requested-With", "Content-Type", "Accept", "Authorization", "X-HTTP-Method-Override", "Set-Cookie", "Cookie", "Request", "withCredentials", "x-nandu-app-api-keys"],
  })
);

//db connect
mongoose.connect(DB_CONNECT, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
let db = mongoose.connection;
db.once("open", () => console.log("Connected to MongoDB"));
db.on("disconnected", () => console.log("Disonnected to MongoDB"));
db.on("reconnected", () => console.log("Reconnected to MongoDB"));
db.on("error", (err) => console.log(err));

//routes
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use("/api/admin", adminRouter);
app.use("/api/user", userRouter);
app.use("/api/main-category", mainCategoryRouter);
app.use("/api/category", categoryRouter);
app.use("/api/sub-category", subCategoryRouter);
app.use("/api/branch", BranchRouter);
app.use("/api/branch-head", BranchHeadRouter);
app.use("/api/delivery-boy", DeliveryboyRouter);
app.use("/api/get-data-count", getDataRouter);
app.use("/api/bull-semen", getBullSemenRouter);
app.use("/api/order", orderRouter);
app.use("/api/manage-inventory", InventoryRouter);
app.use("/api/service-area", ServiceAreaRouter);
app.use("/api/staff-management", StaffManagementRouter);
app.use("/api/bull", BullRouter);
app.use("/api/breed", BreedRouter);
app.use("/api/semencenter", SemencenterRouter);
app.use("/api/distribution", DistributionRouter);
app.use("/api/bullinsemencenter", Bullinsemencenter);
app.use("/api/breedinsemencenter", Breedinsemencenter);
app.use("/api/addtocart", Addtocart);
app.use("/api/reviewandfeedback", ReviewAndFeedback);
app.use("/api/useraddress", UserAddress);
app.use("/api/offers", Offers);
app.use("/api/banners", Banners);
app.get("/", (req, res) => {
  res.send("api is running");
});

// code for notification to send to the particular user
app.post("/send-notification", async (req, res) => {
  const { userId, title, body } = req.body;

  try {
     
      const user = await User.findById(userId);
      if (!user || !user.fcmToken) {
          return res.status(404).send("User or FCM token not found");
      }

      const fcmToken = user.fcmToken;
      await sendNotification(fcmToken, title, body);
      if (user && user.fcmToken) {
          const notification = {
              title: "some thing special for you",
              body: `Buy now and get 10% off on your first order.`,
              orderId: newOrder._id,
          };
          console.log("Updating user notifications:", notification);
          await User.findByIdAndUpdate(userId, { $push: { notifications: notification } });
      }
      res.status(200).send("Notification sent successfully to the user ");
  } catch (error) {
      console.error("Error sending notification:", error);
      res.status(500).send("Failed to send notification");
  }
}) 

let PORT = process.env.PORT || 6050;
app.listen(PORT, () => {
  console.log(`app in running on ${PORT} port`);
});
