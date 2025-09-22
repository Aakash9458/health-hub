import { databaseConfig } from '../../config';
import { supabase } from '../database/connect';

export interface User {
  id: string;
  name: string;
  email: string;
  created_at: Date;
  last_login?: Date;
  is_active: boolean;
  updated_at: Date;
  timestamp: string;
}

export const getUserById = async (id: string) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data as User;
};

export const createUser = async (userData: Omit<User, 'id' | 'created_at' | 'updated_at' | 'timestamp'>) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .insert({
        ...userData,
        timestamp: databaseConfig.timestamp,
        is_active: true
      })
      .select()
      .single();
    
    if (error) throw error;
    return data as User;
  } catch (error: any) {
    console.error('Create user error:', error.message);
    throw error;
  }
};
