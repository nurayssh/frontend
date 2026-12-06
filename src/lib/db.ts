import { createClient } from "@supabase/supabase-js";
import type { Invitation } from "@/app/invitation/botanical/shared";

// Только для сервера: секретный ключ не должен попасть в браузер.
export function db() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("Нет SUPABASE_URL или SUPABASE_SECRET_KEY в .env.local");
  }
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function getInvitation(slug: string): Promise<Invitation | null> {
  const { data, error } = await db()
    .from("invitations")
    .select("bride, groom, event_date, event_time, venue, address, message")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return null;

  return {
    bride: data.bride,
    groom: data.groom,
    date: data.event_date,
    time: data.event_time.slice(0, 5),
    venue: data.venue,
    address: data.address ?? "",
    message: data.message ?? "",
    photo: null,
  };
}
