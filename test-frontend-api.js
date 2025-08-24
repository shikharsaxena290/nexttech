const axios = require('axios');

console.log('🧪 Testing Frontend API Call to PhonePe...');

// Simulate the exact call that the frontend would make
const testFrontendCall = async () => {
  try {
    console.log('📡 Making request to PhonePe endpoint...');
    
    const response = await axios.post('http://localhost:5000/api/payment-methods/phonepe/create-order', {
      amount: 100,
      currency: 'INR',
      orderId: `test_order_${Date.now()}`,
      userPhone: '9999999999',
      upiId: 'test@paytm',
      paymentType: 'UPI',
      redirectUrl: 'http://localhost:3000/payment/upi/callback',
      callbackUrl: 'http://localhost:5000/api/payment-methods/phonepe/callback'
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    
    console.log('✅ Success! Response:', response.status);
    console.log('📄 Data:', JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.error('❌ Error:', error.response?.status, error.response?.statusText);
    console.error('📄 Error Data:', error.response?.data);
    console.error('🔍 Headers sent:', error.config?.headers);
  }
};

testFrontendCall();