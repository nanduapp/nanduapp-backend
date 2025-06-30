const axios = require("axios");
const dotenv = require('dotenv');
dotenv.config();

const { FAST_TO_SMS_API_KEY } = process.env;

const checkWalletBalance = async () => {
  try {
    const response = await axios.get(`https://www.fast2sms.com/dev/wallet?authorization=${FAST_TO_SMS_API_KEY}`, {
      timeout: 5000, // Set timeout in milliseconds
    });

    const apiData = response.data;
    return {
      status: true,
      msg: 'Wallet Balance Fetched',
      balance: apiData && apiData.wallet ? apiData.wallet : 0
    };
  } catch (e) {
    return {
      status: false,
      msg: e.message,
      balance: 0
    };
  }
};

const sendOTPSMS = async ({ otp, numbers, countrycode }) => {
  // Check wallet balance first
  const walletBalance = await checkWalletBalance();
  if (walletBalance.balance <= 0) {
    return {
      status: false,
      msg: 'Low Wallet Balance',
      data: null
    };
  }

  console.log("FAST_TO_SMS_API_KEY", FAST_TO_SMS_API_KEY);

  try {
    // Option 1: Using GET request (recommended for DLT)
    const url = `https://www.fast2sms.com/dev/bulkV2?authorization=${FAST_TO_SMS_API_KEY}&route=dlt&sender_id=TICONA&message=189076&variables_values=${otp}&numbers=${numbers}`;

    const response = await axios.get(url, {
      timeout: 5000
    });

    console.log("SMS sent successfully:", response.data);

    return {
      status: true,
      msg: 'SMS sent successfully',
      data: response.data
    };

  } catch (error) {
    console.error("Error sending SMS:", error.response?.data || error.message);

    return {
      status: false,
      msg: error.response?.data?.message || error.message,
      data: error.response?.data || null
    };
  }
};

// Alternative POST method (if GET doesn't work)
const sendOTPSMS_POST = async ({ otp, numbers, countrycode }) => {
  const walletBalance = await checkWalletBalance();
  if (walletBalance.balance <= 0) {
    return {
      status: false,
      msg: 'Low Wallet Balance',
      data: null
    };
  }

  try {
    const response = await axios.post('https://www.fast2sms.com/dev/bulkV2', null, {
      params: {
        authorization: FAST_TO_SMS_API_KEY,
        route: 'dlt',
        sender_id: 'TICONA',  // Replace with your actual sender ID
        message: '189076',    // Replace with your actual DLT template ID
        variables_values: otp,
        numbers: numbers
      },
      timeout: 5000
    });

    console.log("SMS sent successfully:", response.data);

    return {
      status: true,
      msg: 'SMS sent successfully',
      data: response.data
    };

  } catch (error) {
    console.error("Error sending SMS:", error.response?.data || error.message);

    return {
      status: false,
      msg: error.response?.data?.message || error.message,
      data: error.response?.data || null
    };
  }
};

module.exports = {
  sendOTPSMS,
  sendOTPSMS_POST,  // Alternative method
  checkWalletBalance
};