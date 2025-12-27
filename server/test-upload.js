const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const API_URL = 'http://localhost:5000/api/v1';

// Test credentials (replace with actual admin credentials)
const adminCredentials = {
  email: 'admin@afcaleppo.com',
  password: 'Admin123!',
};

async function testImageUpload() {
  try {
    console.log('📋 Testing Image Upload Functionality\n');

    // 1. Login as admin to get token
    console.log('1️⃣ Logging in as admin...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, adminCredentials);
    const token = loginRes.data.token;
    console.log('✅ Login successful\n');

    // 2. Test single image upload
    console.log('2️⃣ Testing single image upload...');

    // Create a simple test image path
    const testImagePath = path.join(__dirname, 'test-image.jpg');

    // Check if test image exists
    if (!fs.existsSync(testImagePath)) {
      console.log('⚠️  Test image not found. Please create a test-image.jpg file in the server directory.');
      console.log('   You can use any .jpg image for testing.\n');
      return;
    }

    // Create form data
    const formData = new FormData();
    formData.append('image', fs.createReadStream(testImagePath));

    // Upload image
    const uploadRes = await axios.post(`${API_URL}/upload/image`, formData, {
      headers: {
        ...formData.getHeaders(),
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('✅ Single image upload successful!');
    console.log('📸 Image URL:', uploadRes.data.data.url);
    console.log('🆔 Public ID:', uploadRes.data.data.publicId);
    console.log('📐 Dimensions:', `${uploadRes.data.data.width}x${uploadRes.data.data.height}`);
    console.log('📄 Format:', uploadRes.data.data.format);
    console.log('');

    const publicId = uploadRes.data.data.publicId;

    // 3. Test image deletion
    console.log('3️⃣ Testing image deletion...');
    const deleteRes = await axios.delete(`${API_URL}/upload/${encodeURIComponent(publicId)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('✅ Image deleted successfully!\n');

    console.log('🎉 All upload tests passed!');
  } catch (error) {
    console.error('❌ Test failed:');

    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Message:', error.response.data.message || error.response.data);
      console.error('Error Code:', error.response.data.errorCode);
    } else if (error.request) {
      console.error('No response received. Is the server running?');
    } else {
      console.error('Error:', error.message);
    }
  }
}

// Run test
testImageUpload();
