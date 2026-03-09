import { createClient } from '@supabase/supabase-js'

<<<<<<< HEAD
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://yrcnxubodvczzyxlezud.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlyY254dWJvZHZjenp5eGxlenVkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI1MDc5NjAsImV4cCI6MjA4ODA4Mzk2MH0.9ZvbnNlmdu0aqLyNBRZaMc3He9U3ZF-8ln_w9KV1yxA'
=======
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
>>>>>>> miteddy/main

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
