import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { databaseConfig } from '../../config';

let supabase: SupabaseClient | null = null;
let connectionAttempts = 0;
const MAX_RETRIES = 3;

export const connectDatabase = async (): Promise<SupabaseClient> => {
  try {
    if (!supabase) {
      supabase = createClient(
        databaseConfig.url,
        databaseConfig.key,
        databaseConfig.options
      );
    }

    const { data, error } = await supabase.auth.getSession();
    
    if (error) {
      if (connectionAttempts < MAX_RETRIES) {
        connectionAttempts++;
        console.log(`Retrying connection (${connectionAttempts}/${MAX_RETRIES})`);
        return connectDatabase();
      }
      throw error;
    }

    connectionAttempts = 0;
    console.log('Supabase connected successfully');
    return supabase;
  } catch (error: any) {
    throw new Error(`Database connection failed: ${error.message}`);
  }
};

export { supabase };
