function read(value?: string | null) {
  return value?.trim() ? value.trim() : undefined;
}

export const env = {
  siteUrl: read(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000",
  supabaseUrl: read(process.env.NEXT_PUBLIC_SUPABASE_URL),
  supabaseAnonKey: read(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  supabaseServiceRoleKey: read(process.env.SUPABASE_SERVICE_ROLE_KEY),
  ghlApiKey: read(process.env.GHL_API_KEY),
  ghlLocationId: read(process.env.GHL_LOCATION_ID),
  ghlCalendarId: read(process.env.GHL_CALENDAR_ID),
  ghlPipelineId: read(process.env.GHL_PIPELINE_ID)
} as const;

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey);
export const isSupabaseServiceRoleConfigured = Boolean(
  env.supabaseUrl && env.supabaseAnonKey && env.supabaseServiceRoleKey
);
export const isGhlConfigured = Boolean(env.ghlApiKey && env.ghlLocationId);
