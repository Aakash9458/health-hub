import { config } from 'dotenv';
import { connectDatabase } from './database/connect';

config();

const startServer = async () => {
  try {
    console.log('Starting Health Hub application...');
    console.log('Environment:', process.env.NODE_ENV);
    
    const supabase = await connectDatabase();
    if (!supabase) {
      throw new Error('Failed to initialize database');
    }

    console.log('Application started successfully');
  } catch (error) {
    console.error('Application startup failed:', error);
    process.exit(1);
  }
};

process.on('unhandledRejection', (error) => {
  console.error('Unhandled rejection:', error);
  process.exit(1);
});

startServer();
