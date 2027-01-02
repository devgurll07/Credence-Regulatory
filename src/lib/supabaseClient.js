import { createClient } from "@supabase/supabase-js";

const WAIT = 15000; // 15 seconds

// Without a limit, a blocked or very slow connection leaves the page on "Please wait..." for minutes.
function fetchWithLimit(url, options = {}) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), WAIT);
  options.signal?.addEventListener("abort", () => stop.abort());
  return fetch(url, { ...options, signal: stop.signal }).finally(() => clearTimeout(timer));
}

export const supabaseBrowser = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  { global: { fetch: fetchWithLimit } }
);

// True when the login server did not answer. Wrong passwords and similar answers give false.
export const isOffline = (error) => error?.name === "AuthRetryableFetchError";

export const OFFLINE_TEXT =
  "We could not reach the login server. Please check your internet connection or try another network. You can also contact us on WhatsApp.";
