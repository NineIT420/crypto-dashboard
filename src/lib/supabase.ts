import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://hzylpuxrmotenfoxoomi.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6eWxwdXhybW90ZW5mb3hvb21pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5OTk4MTcsImV4cCI6MjA3NjU3NTgxN30.ipDt0k41M8ad1q1oYWEblpHdV0CXiozPmGn9Duel8PU';

// For development without Supabase, we'll use a mock client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

