import env from './config/env.js';
import { connectDB, disconnectDB } from './config/db.js';
import app from './app.js';

let server;

async function shutdown(signal, exitCode = 0) {
  console.log(`${signal} received. Shutting down gracefully...`);

  // Force exit if graceful shutdown hangs
  setTimeout(() => process.exit(1), 10000).unref();

  try {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    await disconnectDB();
  } catch (error) {
    console.error('Error during shutdown:', error);
    exitCode = 1;
  }

  process.exit(exitCode);
}

async function startServer() {
  try {
    // Do not accept requests until the database is reachable
    await connectDB();
  } catch (error) {
    console.error(`Failed to connect to MongoDB: ${error.message}`);
    process.exit(1);
  }

  server = app.listen(env.PORT, () => {
    console.log(`UniCore API listening on port ${env.PORT} (${env.NODE_ENV})`);
  });

  server.on('error', (error) => {
    console.error(`Server error: ${error.message}`);
    process.exit(1);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection:', reason);
  shutdown('unhandledRejection', 1);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught exception:', error);
  process.exit(1);
});

startServer();