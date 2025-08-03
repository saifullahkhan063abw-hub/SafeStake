import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://cohiuvwlnyiaskajxnpv.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvaGl1dndsbnlpYXNrYWp4bnB2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwNTA5MDMsImV4cCI6MjA2OTYyNjkwM30.adRCS1HGLb_cNZVV66ERbCifeF1OB94SjTL3RCsc1CE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);