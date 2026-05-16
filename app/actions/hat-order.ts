"use server";

/*
  Required Supabase table (run once in the SQL editor):

  create table hat_orders (
    id          uuid primary key default gen_random_uuid(),
    name        text not null,
    email       text not null,
    size        text not null,
    notes       text,
    badges      jsonb not null default '[]',
    created_at  timestamptz not null default now()
  );
*/

import { createClient } from "@supabase/supabase-js";

export interface HatOrderData {
  name: string;
  email: string;
  size: string;
  notes: string;
  badges: string[];
}

export async function submitHatOrder(
  data: HatOrderData,
): Promise<{ success: boolean; error?: string }> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return { success: false, error: "Service not configured." };
  }

  const supabase = createClient(url, key);

  const { error } = await supabase.from("hat_orders").insert({
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    size: data.size,
    notes: data.notes.trim(),
    badges: data.badges,
  });

  if (error) return { success: false, error: error.message };
  return { success: true };
}
