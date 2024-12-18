const axios = require("axios");
const dotenv = require('dotenv');
dotenv.config();

const apiKey = process.env.FAST_TO_SMS_API_KEY;

const message = "test message";
const phoneNumber = "9555271705";

const smsData = {
    variables_values: "859658",
    route: "otp",
    numbers: phoneNumber
};

axios.post('https://www.fast2sms.com/dev/bulkV2', smsData, {
    headers: {
        Authorization: apiKey
    },
})
    .then((response) => {
        console.log("sms sent successfully", response.data);
    })
    .catch((error) => {
        console.log("error sending sms", error);
    });
