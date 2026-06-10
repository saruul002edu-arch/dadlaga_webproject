import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

const SUPABASE_URL = "https://bnxfmaokevzkhxksynwv.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJueGZtYW9rZXZ6a2h4a3N5bnd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5NDYxMzQsImV4cCI6MjA5NjUyMjEzNH0.qLvAULTahmgYHpCHzQOCg5O03l-hbC4sYFyy0oCKYJc";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

if (supabase.auth){
    console.log("Connection successful!")
    console.log(supabase.auth)
}