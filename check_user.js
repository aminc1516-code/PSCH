const mongoose = require('mongoose');
const uri = 'mongodb://localhost:27017/psychcds';

mongoose.connect(uri)
  .then(async () => {
    console.log('Connected to MongoDB');
    const db = mongoose.connection.db;
    const usersCollection = db.collection('users');
    const user = await usersCollection.findOne({ username: 'drsmith' });
    console.log('User document:', user);
    await mongoose.disconnect();
    console.log('Disconnected');
  })
  .catch(err => {
    console.error('Error:', err);
  });
