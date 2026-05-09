import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

// Validate environment variables
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables!');
  console.error('Please create a .env file with:');
  console.error('REACT_APP_SUPABASE_URL=your-project-url');
  console.error('REACT_APP_SUPABASE_ANON_KEY=your-anon-key');
}

// Public client (for regular users)
// Use this for: viewing jobs, submitting applications, user registration
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);

// Admin client — uses the SAME anon key but with separate session handling
// Security is enforced via RLS policies in Supabase instead of service_role key
// This is safe for browser-based apps (service_role keys are blocked in browsers)
export const supabaseAdmin = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);

// Log connection status (for debugging)
if (process.env.NODE_ENV === 'development') {
  console.log('🔑 Supabase connected to:', supabaseUrl ? '✅ ' + supabaseUrl : '❌ No URL set');
}
