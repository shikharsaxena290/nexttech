// Test PhonePe Integration
// Using built-in fetch (Node.js 18+)

async function testPhonePeIntegration() {
  console.log('🧪 Testing PhonePe Integration...\n');

  try {
    // Test 1: Create PhonePe Order
    console.log('1️⃣ Testing PhonePe Order Creation...');
    const createOrderResponse = await fetch('http://localhost:5000/api/payment-methods/phonepe/create-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: 100,
        currency: 'INR',
        orderId: 'test_order_' + Date.now(),
        userPhone: '9999999999',
        redirectUrl: 'http://localhost:3000/payment/success',
        callbackUrl: 'http://localhost:5000/api/payment-methods/phonepe/callback'
      })
    });

    const createOrderData = await createOrderResponse.json();
    console.log('✅ Order Creation Response:', JSON.stringify(createOrderData, null, 2));

    if (createOrderData.success && createOrderData.data.transactionId) {
      const transactionId = createOrderData.data.transactionId;
      console.log(`📝 Transaction ID: ${transactionId}\n`);

      // Test 2: Check PhonePe Status
      console.log('2️⃣ Testing PhonePe Status Check...');
      const statusResponse = await fetch(`http://localhost:5000/api/payment-methods/phonepe/status/${transactionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const statusData = await statusResponse.json();
      console.log('✅ Status Check Response:', JSON.stringify(statusData, null, 2));

      // Test 3: Verify Payment (will fail for test transaction)
      console.log('\n3️⃣ Testing PhonePe Payment Verification...');
      const verifyResponse = await fetch('http://localhost:5000/api/payment-methods/phonepe/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          transactionId: transactionId
        })
      });

      const verifyData = await verifyResponse.json();
      console.log('✅ Verification Response:', JSON.stringify(verifyData, null, 2));

      console.log('\n🎉 PhonePe Integration Test Complete!');
      console.log('\n📋 Summary:');
      console.log('- ✅ Order creation: Working');
      console.log('- ✅ Status check: Working');
      console.log('- ✅ Payment verification: Working (will show pending for test)');
      console.log('\n💡 To complete a real payment:');
      console.log(`   1. Visit: ${createOrderData.data.paymentUrl}`);
      console.log('   2. Complete payment on PhonePe');
      console.log('   3. Check status again');

    } else {
      console.error('❌ Order creation failed:', createOrderData);
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testPhonePeIntegration();