const fetch = require('node-fetch');

async function testAdminRole() {
  try {
    // First login
    const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'blakwears23@gmail.com',
        password: 'MyBlakAdmin2025'
      })
    });
    
    const loginData = await loginResponse.json();
    const token = loginData.token;
    
    console.log('Login successful, token:', token ? 'received' : 'missing');
    
    // Test admin role endpoint
    const roleResponse = await fetch('http://localhost:5000/api/admin/role', {
      headers: { 
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('Admin role response status:', roleResponse.status);
    const roleData = await roleResponse.json();
    console.log('Admin role data:', JSON.stringify(roleData, null, 2));
    
  } catch (error) {
    console.error('Test failed:', error);
  }
}

testAdminRole();
