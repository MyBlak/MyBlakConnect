// Test admin authentication
const API_URL = 'http://localhost:5000';

async function testAdminAuth() {
  try {
    // 1. Login as admin
    console.log('1. Testing admin login...');
    const loginResponse = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'blakwears23@gmail.com',
        password: 'MyBlakAdmin2025'
      }),
    });

    if (!loginResponse.ok) {
      const error = await loginResponse.text();
      console.error('Login failed:', error);
      return;
    }

    const loginData = await loginResponse.json();
    console.log('Login successful:', {
      user: loginData.user.email,
      role: loginData.user.role,
      hasToken: !!loginData.token
    });

    // 2. Test authenticated endpoint
    console.log('\n2. Testing authenticated endpoint...');
    const authResponse = await fetch(`${API_URL}/api/admin/test-auth`, {
      headers: {
        'Authorization': `Bearer ${loginData.token}`
      }
    });

    if (!authResponse.ok) {
      const error = await authResponse.text();
      console.error('Auth test failed:', error);
      return;
    }

    const authText = await authResponse.text();
    try {
      const authData = JSON.parse(authText);
      console.log('Auth test successful:', authData);
    } catch (e) {
      console.log('Auth test response:', authText.substring(0, 100) + '...');
    }

    // 3. Test TV content endpoint
    console.log('\n3. Testing TV content endpoint...');
    const tvResponse = await fetch(`${API_URL}/api/admin/tv/content`, {
      headers: {
        'Authorization': `Bearer ${loginData.token}`
      }
    });

    if (!tvResponse.ok) {
      const error = await tvResponse.text();
      console.error('TV content failed:', error);
      return;
    }

    const tvData = await tvResponse.json();
    console.log('TV content successful:', {
      count: tvData.length,
      firstItem: tvData[0]
    });

  } catch (error) {
    console.error('Test failed:', error);
  }
}

// Run the test
testAdminAuth();