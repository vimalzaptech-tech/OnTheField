// import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://ucdllthhgfbojfxluxvc.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVjZGxsdGhoZ2Zib2pmeGx1eHZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAzNjA4NjksImV4cCI6MjA4NTkzNjg2OX0.mwiY3KWBGP-7iUeG1TXFEqMQYIQsv3DKo-xYvQ1sz_c'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
    },
})

