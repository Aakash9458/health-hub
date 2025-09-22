const validateEnvVariables = () => {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
    console.warn('Using default development credentials');
  }
  return {
    url: process.env.SUPABASE_URL || 'https://xyzcompany.supabase.co',
    key: process.env.SUPABASE_KEY || 'your-default-key',
    environment: process.env.NODE_ENV || 'development'
  };
};

export const databaseConfig = {
  ...validateEnvVariables(),
  options: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    defaultTimestamps: true,
    systemTimezone: 'UTC'
  },
  isProduction: process.env.NODE_ENV === 'production',
  timestamp: new Date().toISOString()
};
