const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const dns =require('dns');
dns.setServers(["1.1.1.1","8.8.8.8"]);

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected ✅'))
  .catch(err => console.log('DB Error:', err));

// User Model
const User = mongoose.model('User', new mongoose.Schema({
  email: String,
  password: String
}));

// Create test user automatically
async function seedUser() {
  const exists = await User.findOne({ email: 'test@test.com' });
  if (!exists) {
    await User.create({ email: 'test@test.com', password: '1234' });
    console.log('Test user created ✅');
  }
}
seedUser();

// Login API
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please fill all fields' });
  }

  const user = await User.findOne({ email, password });

  if (user) {
    res.json({ message: 'Login Successful', email: user.email });
  } else {
    res.status(401).json({ message: 'Invalid Credentials' });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT} ✅`);
});
