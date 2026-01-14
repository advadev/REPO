require('dotenv').config();
const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

console.log('🔍 Testing Cloudinary Connection...\n');
console.log('📋 Configuration:');
console.log('   Cloud Name:', process.env.CLOUDINARY_CLOUD_NAME || '❌ NOT SET');
console.log('   API Key:', process.env.CLOUDINARY_API_KEY ? '✅ SET' : '❌ NOT SET');
console.log('   API Secret:', process.env.CLOUDINARY_API_SECRET ? '✅ SET' : '❌ NOT SET');
console.log('\n⏳ Testing connection...\n');

// Test the connection by fetching account details
cloudinary.api.ping()
  .then((result) => {
    console.log('✅ SUCCESS! Cloudinary is connected properly!');
    console.log('📊 Response:', result);
    console.log('\n🎉 You can now upload images to Cloudinary!');
    process.exit(0);
  })
  .catch((error) => {
    console.log('❌ FAILED! Could not connect to Cloudinary');
    console.log('📝 Error:', error.message);
    console.log('\n💡 Troubleshooting:');
    console.log('   1. Make sure your .env file has the correct credentials');
    console.log('   2. Check if CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET are set');
    console.log('   3. Verify your credentials at https://console.cloudinary.com/');
    process.exit(1);
  });
