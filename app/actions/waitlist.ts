"use server";

import { getSupabase } from "@/lib/supabase";
import { isValidEmail, normalizeEmail } from "@/lib/referral";

export type WaitlistResult =
  | {
      ok: true;
      email: string;
      position: number;
      referralCode: string;
      alreadyJoined: boolean;
    }
  | { ok: false; error: string };

type FormInput = {
  email: string;
  referredBy?: string | null;
  source?: string | null;
  company?: string | null;
};

export async function joinWaitlist(input: FormInput): Promise<WaitlistResult> {
  if (input.company && input.company.trim().length > 0) {
    return { ok: true, email: "", position: 0, referralCode: "", alreadyJoined: false };
  }

  const email = normalizeEmail(input.email || "");
  if (!isValidEmail(email)) {
    return { ok: false, error: "That doesn't look like a valid email." };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return {
      ok: false,
      error: "Waitlist isn't connected yet. Set up Supabase env vars to enable signups.",
    };
  }

  const referredBy =
    input.referredBy && input.referredBy.trim().length > 0 ? input.referredBy.trim() : null;

  const { data: existing } = await supabase
    .from("waitlist")
    .select("email, referral_code, position")
    .eq("email", email)
    .maybeSingle();

  if (existing) {
    return {
      ok: true,
      email: existing.email,
      position: existing.position,
      referralCode: existing.referral_code,
      alreadyJoined: true,
    };
  }

  const { data: inserted, error } = await supabase
    .from("waitlist")
    .insert({
      email,
      referred_by: referredBy,
      source: input.source ?? "landing",
    })
    .select("email, referral_code, position")
    .single();

  if (error || !inserted) {
    return { ok: false, error: "Something broke on our side. Try again in a sec." };
  }

  return {
    ok: true,
    email: inserted.email,
    position: inserted.position,
    referralCode: inserted.referral_code,
    alreadyJoined: false,
  };
}

export async function getSignupCount(): Promise<number> {
  const supabase = getSupabase();
  if (!supabase) return 0;
  const { count } = await supabase
    .from("waitlist")
    .select("id", { count: "exact", head: true });
  return count ?? 0;
}
