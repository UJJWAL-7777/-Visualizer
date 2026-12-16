import dotenv from 'dotenv';

dotenv.config();

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/algoverse3d',
  jwtSecret: process.env.JWT_SECRET || 'algoverse3d_fallback_dev_secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};

if (env.nodeEnv === 'production' && (!process.env.JWT_SECRET || env.jwtSecret === 'algoverse3d_fallback_dev_secret')) {
  throw new Error('FATAL: JWT_SECRET must be set in production.');
}

export default env;
