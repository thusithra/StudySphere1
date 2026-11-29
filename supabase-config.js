const SUPABASE_URL = "https://sqxinwztiumzysykkbnk.supabase.co/rest/v1/";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_CVCdsYcQoRMC2QxgBN11_g_8UrkJ77U";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
