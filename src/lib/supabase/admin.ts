import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { serverEnv } from "@/lib/env.server";

let admin: SupabaseClient | null = null;

/**
 * Supabase client with the service role key: bypasses RLS, so it is used only
 * in server code (route handlers), never sent to the browser, and every query
 * it runs is written for one narrow job. Null until Supabase is configured.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const url = serverEnv.NEXT_PUBLIC_SUPABASE_URL;
  const key = serverEnv.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  admin ??= createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return admin;
}
