// Supabase Configuration
// Replace with your actual Supabase URL and Anon Key
const SUPABASE_CONFIG = {
  url: "https://your-supabase-project.supabase.co",
  anonKey: "your-anon-public-jwt-key-here"
};

// Initialize Supabase Client
const supabase = window.supabase ? window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey) : null;

// Global settings
const CONFIG = {
  siteName: "LearnDesigning",
  siteUrl: window.location.origin,
  defaultAuthor: "Shoaib Ali"
};