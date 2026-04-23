import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type WaitlistRow = {
  id: string;
  email: string;
  referral_code: string;
  referred_by: string | null;
  position: number;
  source: string | null;
  created_at: string;
};

let client: SupabaseClient | null = null;

function isValidHttpUrl(value: string | undefined): boolean {
  if (!value) return false;
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export function getSupabase(): SupabaseClient | null {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!isValidHttpUrl(url) || !anonKey || anonKey.startsWith("your_")) return null;
  client = createClient(url!, anonKey!, { auth: { persistSession: false } });
  return client;
}
