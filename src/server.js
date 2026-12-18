const mongoose = require('mongoose');
const env = require('./config/env');
const app = require('./app');

async function start() {
  try {
    await mongoose.connect(env.mongoUrl);
    app.listen(env.port, () => console.log(`API on http://localhost:${env.port}`));
  } catch (err) {
    console.error('Cannot connect to the database', err);
    process.exit(1);
  }
}

start();
