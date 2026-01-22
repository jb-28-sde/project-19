const app = require('./app');
const config = require('./config');          // ✅ FIXED
const connectDB = require('./config/database');
const logger = require('./utils/logger');

let server;

const startServer = async () => {
  try {
    await connectDB();

    server = app.listen(config.port, () => {
      logger.info(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   💳 GFGPay API Server                                    ║
║                                                           ║
║   Environment: ${config.env}                              
║   Port: ${config.port}                                    
║   URL: http://localhost:${config.port}                    
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

process.on('unhandledRejection', (err) => {
  logger.error(err);
  if (server) server.close(() => process.exit(1));
  else process.exit(1);
});

process.on('uncaughtException', (err) => {
  logger.error(err);
  process.exit(1);
});

startServer();
