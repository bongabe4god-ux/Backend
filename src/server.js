const app = require('../app');
const env = require('./config/environment');
const { connectDatabase } = require('./config/database');

async function start() {
  await connectDatabase();
  console.log('MongoDB connected');
  app.listen(env.port, () => console.log(`SAICMS API listening on port ${env.port}`));
}

start().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});
