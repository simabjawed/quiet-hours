// supabase/functions/send-notifications/index.ts

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req: Request) => {
  // just log requests
  console.log("Function invoked:", req.method, req.url);

  return new Response(
    JSON.stringify({ message: "Function is working ✅" }),
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
});
