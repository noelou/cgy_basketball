import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://urmebcryjxryflhawbgk.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVybWViY3J5anhyeWZsaGF3YmdrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5OTQyODgsImV4cCI6MjA3MDU3MDI4OH0.K5v9nIeFy-MxuV1UqdHGPPMdJLYqLK6xgfW46T5PA_c'

export const supabase = createClient(supabaseUrl, supabaseKey);