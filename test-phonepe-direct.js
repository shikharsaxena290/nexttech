// Direct test of PhonePe endpoint
// Using built-in fetch (Node.js 18+)

async function testPhonePeEndpoint() {
  console.log('🧪 Testing PhonePe Endpoint Directly...\n');

  try {
    console.log('1️⃣ Testing PhonePe Create Order Endpoint...');
    
    const response = await fetch('http://localhost:5000/api/payment-methods/phonepe/create-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        amount: 100,
        currency: 'INR',
        orderId: `test_order_${Date.now()}`,
        userPhone: '9999999999',
        redirectUrl: 'http://localhost:3000/payment/success',
        callbackUrl: 'http://localhost:5000/api/payment-methods/phonepe/callback'
      })
    });

    console.log('Response Status:', response.status);
    console.log('Response Headers:', Object.fromEntries(response.headers.entries()));
    
    const responseText = await response.text();
    console.log('Response Body:', responseText);

    if (response.status === 415) {
      console.log('\n❌ HTTP 415 Error - Checking server logs...');
      console.log('This indicates the server is not accepting JSON content-type');
    } else if (response.ok) {
      console.log('\n✅ Request successful!');
      const data = JSON.parse(responseText);
      console.log('Parsed Response:', JSON.stringify(data, null, 2));
    } else {
      console.log('\n❌ Request failed with status:', response.status);
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testPhonePeEndpoint();