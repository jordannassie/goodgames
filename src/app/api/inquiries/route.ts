import { inquirySchema } from "@/lib/inquiries";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { brand } from "@/config/brand";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ error: "Check the form and try again." }, { status: 400 });
  }

  if (parsed.data.company_website_confirm) {
    return Response.json({ ok: true, stored: false });
  }

  if (!getSupabaseEnv()) {
    return Response.json(
      {
        ok: false,
        stored: false,
        error: `The partnership desk is not connected yet. Email ${brand.email}.`,
      },
      { status: 503 },
    );
  }

  const supabase = await createClient();
  const { error } = await supabase.from("partner_inquiries").insert({
    contact_name: parsed.data.name,
    company_name: parsed.data.company,
    email: parsed.data.email,
    website: parsed.data.website || null,
    operating_region: parsed.data.region,
    game_interest: parsed.data.game || null,
    message: parsed.data.message,
    inquiry_status: "new",
  });

  if (error) {
    return Response.json(
      { ok: false, error: `We could not save the inquiry. Email ${brand.email}.` },
      { status: 500 },
    );
  }

  return Response.json({ ok: true, stored: true });
}
