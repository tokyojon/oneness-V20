import { createServerClient } from "@supabase/ssr";

// NOTE: This file uses 'next/server' which is specific to Next.js.
// Since this is a Vite project, this file is provided for reference/compatibility
// but will not function in the current client-side architecture.

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const createClient = (request: any) => {
  // Mock response for compatibility - in Next.js this would be NextResponse.next()
  let supabaseResponse = {
    headers: request.headers,
    cookies: request.cookies
  };

  createServerClient(
    supabaseUrl!,
    supabaseKey!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet: any[]) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        },
      },
    },
  );

  return supabaseResponse;
};
