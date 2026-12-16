import env from './config/env.js';
import { connectDB, disconnectDB } from './config/db.js';
import app from './app.js';
import logger from './utils/logger.js';

let server;

async function startServer() {
  try {
    await connectDB();
    server = app.listen(env.port, () => {
      logger.info(`AlgoVerse 3D API running in ${env.nodeEnv} mode on port ${env.port}`);
    });
  } catch (error) {
    logger.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
}

async function shutdown(signal) {
  logger.info(`${signal} received. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  } else {
    await disconnectDB();
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer();
