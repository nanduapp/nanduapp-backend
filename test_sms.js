// test_sms.js
const { sendOTPSMS, checkWalletBalance } = require('./utils/sms.helper'); // Replace with your actual file name

// Test function
const testSMSIntegration = async () => {
    console.log('🚀 Starting SMS Integration Test...\n');

    try {
        // Step 1: Test wallet balance
        console.log('📊 Checking wallet balance...');
        const balanceResult = await checkWalletBalance();
        console.log('Balance Result:', balanceResult);

        if (!balanceResult.status) {
            console.error('❌ Wallet balance check failed:', balanceResult.msg);
            return;
        }

        if (balanceResult.balance <= 0) {
            console.error('❌ Insufficient wallet balance:', balanceResult.balance);
            return;
        }

        console.log('✅ Wallet balance sufficient:', balanceResult.balance);
        console.log('---');

        // Step 2: Test SMS sending
        console.log('📱 Sending test SMS...');
        const smsResult = await sendOTPSMS({
            otp: '123456',           // Test OTP
            numbers: '8738802569',   // Replace with your test number
            countrycode: '+91'       // Optional parameter
        });

        console.log('SMS Result:', smsResult);

        if (smsResult.status) {
            console.log('✅ SMS sent successfully!');
            console.log('Response data:', smsResult.data);
        } else {
            console.error('❌ SMS sending failed:', smsResult.msg);
            console.error('Error data:', smsResult.data);
        }

    } catch (error) {
        console.error('❌ Test failed with error:', error.message);
        console.error('Full error:', error);
    }
};

// Run the test
console.log('='.repeat(50));
console.log('         FAST2SMS INTEGRATION TEST');
console.log('='.repeat(50));

testSMSIntegration()
    .then(() => {
        console.log('\n' + '='.repeat(50));
        console.log('         TEST COMPLETED');
        console.log('='.repeat(50));
    })
    .catch((error) => {
        console.error('\n❌ Test execution failed:', error);
    });