import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";
export const sendEnquiry = createServerFn({ method: "POST" })
  .inputValidator(contactSchema)
  .handler(async ({ data }) => {
    const { createClient } = await import("@supabase/supabase-js");
    const { getRequestHeader } = await import("@tanstack/react-start/server");
    const origin = getRequestHeader("origin");
    const host = getRequestHeader("host");
    if (origin && new URL(origin).host !== host) throw new Error("Please send your message from this website.");
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("Messages are unavailable. Please use the direct email link.");
    const client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      } },
    });
    const { error } = await client.from("contact_submissions").insert(data);
    if (error) throw new Error("Your message couldn't be saved. Please try again or email me directly.");
    return { success: true };
  });
