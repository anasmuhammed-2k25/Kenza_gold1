import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';

// Fix for Windows / Local DNS SRV resolution error (querySrv ECONNREFUSED)
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (err) {
  console.warn('⚠️ Could not set custom DNS servers:', err.message);
}

dotenv.config();

const uri = process.env.MONGO_URI;

if (!uri) {
  console.error('❌ Error: MONGO_URI is not defined in backend/.env');
  process.exit(1);
}

const maskedUri = uri.replace(/:([^:@]+)@/, ':****@');
console.log('Testing connection to MONGO_URI:', maskedUri);

if (uri.includes('CLUSTER_NAME')) {
  console.error('\n⚠️  Notice: MONGO_URI contains the placeholder string "CLUSTER_NAME".');
  console.error('Please replace "CLUSTER_NAME" in backend/.env with your actual MongoDB Atlas cluster host (e.g. cluster0.abc12.mongodb.net).\n');
}

try {
  const conn = await mongoose.connect(uri);
  console.log(`✅ SUCCESS: Connected to MongoDB Atlas! (${conn.connection.host})`);
  process.exit(0);
} catch (err) {
  console.error('\n❌ MongoDB Connection Failed:', err.message);
  if (err.message.includes('ENOTFOUND') || err.message.includes('querySrv')) {
    console.error('💡 Tip: Ensure your cluster hostname in backend/.env is accurate and your IP address is whitelisted (0.0.0.0/0) on MongoDB Atlas Network Access.');
  }
  process.exit(1);
}
