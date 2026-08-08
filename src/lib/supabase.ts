// Native dependency-free Supabase REST Client
const metaEnv = (import.meta as any).env || {};
const SUPABASE_URL = metaEnv.VITE_SUPABASE_URL || 'https://qtztpljepqqnlnmdkfjd.supabase.co';
const SUPABASE_ANON_KEY = metaEnv.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0enRwbGplcHFxbmxubWRrZmpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYxOTUwNDQsImV4cCI6MjEwMTc3MTA0NH0.jAddr4b8Efp5QNObK9nkUjJOKCC1hrOqPYzUFQq--F8';

export interface ContactPayload {
  full_name: string;
  email_address: string;
  message: string;
}

export async function submitToSupabase(payload: ContactPayload) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.message || 'Failed to submit message to Supabase.');
  }

  return true;
}
