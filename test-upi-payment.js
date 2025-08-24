const axios = require('axios');

console.log('🧪 Testing UPI Payment Flow...');

// Test the exact UPI payment flow
const testUPIPayment = async () => {
  try {
    console.log('📡 Making UPI payment request...');
    
    const response = await axios.post('http://localhost:5000/api/payment-methods/phonepe/create-order', {
      amount: 100,
      currency: 'INR',
      orderId: `upi_order_${Date.now()}`,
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
    
    console.log('✅ UPI Payment Success! Response:', response.status);
    console.log('📄 Transaction Data:', JSON.stringify(response.data, null, 2));
    
    // Test if the response can be formatted for UPI component
    const data = response.data.data;
    const upiFormatted = {
      paymentId: data.transactionId,
      qrCode: `upi://pay?pa=merchant@phonepe&pn=NextTech&am=${100}&cu=INR&tn=${data.orderId}`,
      deepLink: `upi://pay?pa=merchant@phonepe&pn=NextTech&am=${100}&cu=INR&tn=${data.orderId}`,
      amount: 100,
      orderId: data.orderId,
      upiId: 'test@paytm',
      status: 'pending'
    };
    
    console.log('🎯 UPI Component Format:', JSON.stringify(upiFormatted, null, 2));
    
  } catch (error) {
    console.error('❌ UPI Payment Error:', error.response?.status, error.response?.statusText);
    console.error('📄 Error Data:', error.response?.data);
    console.error('🔍 Request Headers:', error.config?.headers);
    console.error('🔍 Request Data:', error.config?.data);
  }
};

testUPIPayment();